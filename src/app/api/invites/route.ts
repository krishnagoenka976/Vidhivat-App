import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.user.role !== "DEVELOPER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { projectId, email, towerName, flatNo } = await req.json();

    // Verify project belongs to developer
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project || project.developerId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized for this project" }, { status: 403 });
    }

    // Generate unique robust token
    const crypto = await import('crypto');
    const token = crypto.randomBytes(16).toString("hex");

    const invite = await prisma.buyerInvite.create({
      data: {
        token,
        projectId,
        email,
        towerName: towerName || null,
        flatNo: flatNo || null,
      }
    });

    return NextResponse.json({ success: true, token, invite });
  } catch (error) {
    console.error("Invite generation error", error);
    return NextResponse.json({ error: "Failed to create invite" }, { status: 500 });
  }
}
