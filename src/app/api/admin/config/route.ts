import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized. Admins only." }, { status: 401 });
  }

  try {
    const { stateName, stateCode, templateName, frequency, items } = await req.json();

    // Setup nested creation: State -> Template -> TemplateItems
    const stateRecord = await prisma.state.create({
      data: {
        name: stateName,
        code: stateCode.toUpperCase(),
        templates: {
          create: {
            name: templateName,
            frequency: frequency,
            templateItems: {
              create: items.map((i: any) => ({
                name: i.name,
                isRequired: i.isRequired
              }))
            }
          }
        }
      }
    });

    return NextResponse.json({ success: true, state: stateRecord });
  } catch (error) {
    console.error("Admin config error", error);
    return NextResponse.json({ error: "Failed to create state integration mapping." }, { status: 500 });
  }
}
