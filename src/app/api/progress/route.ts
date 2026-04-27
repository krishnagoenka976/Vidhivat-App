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
    const { projectId, comment, progressPercent, photoUrl } = await req.json();

    // Verify project belongs to developer
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project || project.developerId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized for this project" }, { status: 403 });
    }

    const update = await prisma.progressUpdate.create({
      data: {
        projectId,
        comment,
        progressPercent,
        photoUrl
      }
    });

    return NextResponse.json({ success: true, update });
  } catch (error) {
    console.error("Progress log error", error);
    return NextResponse.json({ error: "Failed to log progress" }, { status: 500 });
  }
}
