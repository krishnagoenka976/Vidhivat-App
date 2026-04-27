import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const states = await prisma.state.findMany({
      select: {
        id: true,
        code: true,
        name: true,
      },
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ states }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch states" }, { status: 500 });
  }
}
