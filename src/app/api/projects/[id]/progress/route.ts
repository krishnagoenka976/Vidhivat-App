import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getSession();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const updates = await prisma.progressUpdate.findMany({
      where: { projectId: params.id },
      orderBy: { date: "desc" }
    });

    return NextResponse.json({ updates }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getSession();
    if (!session?.user || session.user.role !== "DEVELOPER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { progressPercent, comment, photoUrl, towerId, milestoneId } = await req.json();

    const update = await prisma.progressUpdate.create({
      data: {
        projectId: params.id,
        progressPercent: parseFloat(progressPercent),
        comment,
        photoUrl,
        towerId,
        milestoneId
      }
    });

    // Optionally update the Tower progress if applicable
    if (towerId && progressPercent) {
      await prisma.tower.update({
        where: { id: towerId },
        data: { progressPercent: parseFloat(progressPercent) }
      });
    }

    return NextResponse.json({ message: "Progress updated", update }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
