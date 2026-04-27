import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session || session.user.role !== "DEVELOPER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { status, fileUrl } = await req.json();

    const updated = await prisma.complianceItem.update({
      where: { id: params.id },
      data: {
        status,
        ...(fileUrl && { fileUrl }),
      },
      include: {
        project: true
      }
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("Compliance update error:", error);
    return NextResponse.json({ error: "Failed to update compliance item" }, { status: 500 });
  }
}
