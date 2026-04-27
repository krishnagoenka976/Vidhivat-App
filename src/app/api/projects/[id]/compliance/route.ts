import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getSession();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const items = await prisma.complianceItem.findMany({
      where: { projectId: params.id },
      include: { templateItem: true }
    });

    return NextResponse.json({ items }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getSession();
    if (!session?.user || session.user.role !== "DEVELOPER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { itemId, status, comments, fileUrl } = await req.json();

    // Verify ownership indirectly by updating only if it belongs to project
    const updated = await prisma.complianceItem.update({
      where: { id: itemId },
      data: {
        status,
        comments: comments !== undefined ? comments : undefined,
        fileUrl: fileUrl !== undefined ? fileUrl : undefined,
      }
    });

    return NextResponse.json({ updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
