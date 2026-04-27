import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import { GoogleGenerativeAI } from "@google/generative-ai";

const prisma = new PrismaClient();
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { projectId } = await req.json();
    if (!projectId) return NextResponse.json({ error: "Project ID needed" }, { status: 400 });

    const p = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        progressUpdates: true,
        complianceItems: { include: { templateItem: true } },
      }
    });

    if (!p) return NextResponse.json({ error: "Project not found" }, { status: 404 });

    const completedA = p.complianceItems.filter((c: any) => c.status === "COMPLETED").length;
    const totalA = p.complianceItems.length;
    
    // Average update progress
    const tProgress = p.progressUpdates.length > 0 ? p.progressUpdates[0].progressPercent : 0;

    // Simulate AI prompt string
    const promptString = `
      You are an expert real estate compliance assistant. Provide a brief 3-sentence summary of this project:
      Project: ${p.name} in ${p.city}
      Latest Progress: ${tProgress}%
      Approvals: ${completedA} out of ${totalA} complete.
      Original Completion Date: ${new Date(p.expectedEndDate).toLocaleDateString()}
    `;

    // Real AI if API Key is configured
    if (genAI) {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      const result = await model.generateContent(promptString);
      const response = await result.response;
      return NextResponse.json({ summary: response.text() });
    }

    // Static Fallback
    const mockMsg = `The ${p.name} project in ${p.city} is currently reporting an aggregate structural progress of ${tProgress}%. Compliance checks show that ${completedA} out of ${totalA} vital safety and regulatory approvals have currently been secured. Based on current milestones, it is targeting a final completion date around ${new Date(p.expectedEndDate).toLocaleDateString()}.`;
    
    return NextResponse.json({ summary: mockMsg });

  } catch (error: any) {
    console.error("AI Gen Error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate AI summary" }, { status: 500 });
  }
}
