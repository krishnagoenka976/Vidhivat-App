import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { getChecklistForLocation } from "@/lib/checklist-templates";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const session = await getSession();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const role = session.user.role;
    const userId = session.user.id;

    let projects;
    
    if (role === "ADMIN") {
      projects = await prisma.project.findMany({
        include: { developer: true, state: true, towers: true, milestones: true },
        orderBy: { createdAt: "desc" }
      });
    } else if (role === "DEVELOPER") {
      projects = await prisma.project.findMany({
        where: { developerId: userId },
        include: { developer: true, state: true, towers: true, milestones: true },
        orderBy: { createdAt: "desc" }
      });
    } else {
      // For MVP buyer role we might just show basic info or link buyer directly.
      projects = await prisma.project.findMany({
        include: { developer: true, state: true, towers: true, milestones: true },
        orderBy: { createdAt: "desc" }
      });
    }

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session?.user || session.user.role !== "DEVELOPER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, city, stateId, reraId, type, startDate, expectedEndDate } = body;

    if (!name || !city || !stateId || !type || !startDate || !expectedEndDate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Create the project
    const project = await prisma.project.create({
      data: {
        name,
        city,
        stateId,
        reraId,
        type,
        startDate: new Date(startDate),
        expectedEndDate: new Date(expectedEndDate),
        developerId: session.user.id,
      },
    });

    // 2. Resolve state code from stateId
    const state = await prisma.state.findUnique({ where: { id: stateId } });
    if (!state) {
      return NextResponse.json({ message: "Project created, but state not found for compliance generation", project }, { status: 201 });
    }

    // 3. Get the merged checklist template for this state + city
    const checklistItems = getChecklistForLocation(state.code, city);

    if (checklistItems.length > 0) {
      // 4. Find or create a ComplianceTemplate for this state
      //    We look for the state default template first
      let template = await prisma.complianceTemplate.findFirst({
        where: { stateId: state.id },
        include: { templateItems: true },
      });

      if (!template) {
        // Create a template on the fly if none exists
        template = await prisma.complianceTemplate.create({
          data: {
            stateId: state.id,
            name: `${state.name} RERA Auto-Generated`,
            frequency: "ONCE",
          },
          include: { templateItems: true },
        });
      }

      // 5. For each checklist item from the static config, find or create TemplateItem,
      //    then create a ComplianceItem linked to this project
      for (const item of checklistItems) {
        // Find existing TemplateItem matching this label under any template for this state
        let templateItem = await prisma.templateItem.findFirst({
          where: {
            name: item.label,
            template: { stateId: state.id },
          },
        });

        if (!templateItem) {
          // Create a new TemplateItem under the state's template
          templateItem = await prisma.templateItem.create({
            data: {
              complianceTemplateId: template.id,
              name: item.label,
              authority: item.authority,
              isRequired: item.required,
            },
          });
        }

        // Create the ComplianceItem for this project
        await prisma.complianceItem.create({
          data: {
            projectId: project.id,
            templateItemId: templateItem.id,
            status: "NOT_STARTED",
          },
        });
      }
    }

    return NextResponse.json({ message: "Project created with compliance checklist", project }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
