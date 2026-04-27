import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function DeveloperCompliance() {
  const session = await getSession();
  if (!session || session.user.role !== "DEVELOPER") {
    redirect("/login");
  }

  const projects = await prisma.project.findMany({
    where: { developerId: session.user.id },
    include: { complianceItems: { include: { templateItem: true } } },
    orderBy: { createdAt: "desc" },
  });

  // Calculate global pending documents
  let totalPending = 0;
  let totalCritical = 0; // Approaching or past duration

  projects.forEach((p: any) => {
      p.complianceItems.forEach((c: any) => {
          if (c.status !== "COMPLETED") {
              totalPending++;
              // Arbitrary logic for critical in MVP
              if (c.status === "NOT_STARTED") totalCritical++;
          }
      });
  });

  return (
    <div className="text-on-background bg-[#f8f9ff] min-h-screen">
      {/* Sidebar */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-[#eff4ff] border-r border-slate-200/10 flex flex-col p-4 space-y-2 z-[60] hidden md:flex">
        <div className="mb-8 px-2 py-4">
          <h1 className="font-headline font-extrabold text-[#041627] text-2xl tracking-tighter">Vidhivat SaaS</h1>
          <p className="text-xs text-on-surface-variant/70 uppercase tracking-widest mt-1">Enterprise Compliance</p>
        </div>
        <nav className="flex-1 space-y-1">
          <Link href="/dashboard/developer" className="w-full text-slate-600 hover:bg-slate-200/50 flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Overview</span>
          </Link>
          <Link href="/dashboard/developer/milestones" className="w-full text-slate-600 hover:bg-slate-200/50 flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left">
            <span className="material-symbols-outlined">event_available</span>
            <span>Milestones</span>
          </Link>
          <Link href="/dashboard/developer/compliance" className="bg-white text-[#006c49] font-semibold rounded-lg shadow-sm flex items-center gap-3 px-4 py-3 transition-all">
            <span className="material-symbols-outlined">verified_user</span>
            <span>Compliance</span>
          </Link>
          <Link href="/profile" className="w-full text-slate-600 hover:bg-slate-200/50 flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left">
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </Link>
        </nav>
        <div className="pt-4 border-t border-slate-200/10 space-y-1">
          <Link href="/projects/new" className="w-full bg-primary text-white rounded-xl py-3 px-4 font-bold flex items-center justify-center gap-2 mb-4 hover:opacity-90 transition-all">
            <span className="material-symbols-outlined">add</span>
            <span>New Project</span>
          </Link>
          <a href="/api/auth/logout" className="w-full text-slate-600 hover:bg-slate-200/50 flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-left">
            <span className="material-symbols-outlined">logout</span>
            <span>Sign Out</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen pb-12">
        <header className="sticky top-0 z-50 bg-slate-50/80 backdrop-blur-md flex justify-between items-center px-8 py-4 border-b border-outline-variant/10">
          <div className="flex items-center gap-8">
            <h2 className="font-headline font-bold text-lg tracking-tight text-[#041627]">Global Compliance Vault</h2>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/profile" className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm hover:opacity-80 transition-opacity">
              {session.user.name.charAt(0)}
            </Link>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
            
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/50 flex flex-col justify-center">
                <span className="text-on-surface-variant font-bold text-sm tracking-widest uppercase">Pending Documents</span>
                <span className="text-4xl font-black text-primary mt-2">{totalPending}</span>
            </div>
            <div className="bg-[#fff0f0] p-6 rounded-3xl shadow-sm border border-[#ffcfcf] flex flex-col justify-center">
                <span className="text-red-900 font-bold text-sm tracking-widest uppercase">Critical RERA Deadlines</span>
                <span className="text-4xl font-black text-red-600 mt-2">{totalCritical}</span>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/50">
            <h3 className="font-headline font-bold text-xl text-[#041627] mb-6">Master Compliance Need-To-Do List</h3>
            <p className="text-on-surface-variant font-medium mb-8">
              This dashboard provides an aggregated legal and documentary checklist across your portfolio. Resolve these pending compliance items to raise your project transparency scores.
            </p>

            {projects.length === 0 ? (
              <p className="text-slate-500 italic">No active projects with compliance modules.</p>
            ) : (
                <div className="space-y-6">
                {projects.map((p: any) => {
                    const pendings = p.complianceItems.filter((c: any) => c.status !== "COMPLETED");
                    if (pendings.length === 0) return null;
                    
                    return (
                        <div key={p.id} className="border-l-4 border-error pl-6 py-2">
                            <Link href={`/projects/${p.id}?tab=compliance`} className="font-bold text-lg text-primary hover:underline flex items-center gap-2">
                                <span className="material-symbols-outlined text-xl">folder_open</span>
                                {p.name} - {p.city}
                            </Link>
                            <ul className="mt-4 space-y-3">
                                {pendings.map((c: any) => (
                                    <li key={c.id} className="flex justify-between items-center bg-surface-container-low p-3 rounded-xl border border-outline-variant/10">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-sm text-[#041627]">{c.templateItem?.name || 'Document Verification'}</span>
                                            <span className="text-[10px] text-on-surface-variant tracking-widest uppercase mt-1">Due based on Project Status</span>
                                        </div>
                                        <Link href={`/projects/${p.id}?tab=compliance`} className="bg-primary hover:bg-primary-container hover:text-on-primary-container text-white text-xs font-bold px-4 py-2 rounded-full transition-colors transition-all">
                                            Go to Upload
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
