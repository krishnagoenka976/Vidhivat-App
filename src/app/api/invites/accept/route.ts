import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.user.role !== "BUYER") {
    return NextResponse.json({ error: "Unauthorized. Must be a registered Buyer." }, { status: 401 });
  }

  try {
    const { token } = await req.json();

    const invite = await prisma.buyerInvite.findUnique({
      where: { token }
    });

    if (!invite) return NextResponse.json({ error: "Invalid token" }, { status: 404 });
    if (invite.used) return NextResponse.json({ error: "Invite already claimed" }, { status: 400 });

    // Link buyer to project atomically
    const [buyerLink, updatedInvite] = await prisma.$transaction([
      prisma.projectBuyer.create({
        data: {
          projectId: invite.projectId,
          userId: session.user.id,
          towerName: invite.towerName,
          flatNo: invite.flatNo
        }
      }),
      prisma.buyerInvite.update({
        where: { id: invite.id },
        data: { used: true }
      })
    ]);

    return NextResponse.json({ success: true, projectId: buyerLink.projectId });
  } catch (error) {
    console.error("Invite accept error", error);
    return NextResponse.json({ error: "You may have already linked this app to your profile, or an error occurred." }, { status: 500 });
  }
}
