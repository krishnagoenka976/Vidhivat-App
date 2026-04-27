import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function DeveloperDashboard() {
  const session = await getSession();
  if (!session || session.user.role !== "DEVELOPER") {
    redirect("/login");
  }

  const projects = await prisma.project.findMany({
    where: { developerId: session.user.id },
    include: { towers: true, milestones: true, complianceItems: true },
    orderBy: { createdAt: "desc" },
  });

  const totalProjects = projects.length;
  // Simplified logic for MVP: On track if all compliance items are done or in progress
  let onTrack = 0;
  let atRisk = 0;

  projects.forEach((p: any) => {
    const hasNotStarted = p.complianceItems.some((c: any) => c.status === "NOT_STARTED");
    if (hasNotStarted && p.complianceItems.length > 0) atRisk++;
    else onTrack++;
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
          <Link href="/dashboard/developer" className="bg-white text-[#006c49] font-semibold rounded-lg shadow-sm flex items-center gap-3 px-4 py-3 transition-all">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Overview</span>
          </Link>
          <Link href="/dashboard/developer/milestones" className="w-full text-slate-600 hover:bg-slate-200/50 flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left">
            <span className="material-symbols-outlined">event_available</span>
            <span>Milestones</span>
          </Link>
          <Link href="/dashboard/developer/compliance" className="w-full text-slate-600 hover:bg-slate-200/50 flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left">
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
            <h2 className="font-headline font-bold text-lg tracking-tight text-[#041627]">Overview</h2>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/profile" className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm hover:opacity-80 transition-opacity">
              {session.user.name.charAt(0)}
            </Link>
          </div>
        </header>

        <div className="pt-8 px-8 max-w-[1600px] mx-auto">
          <div className="mb-10">
            <h3 className="text-3xl font-black text-primary tracking-tight mb-2">Developer Dashboard</h3>
            <p className="text-on-surface-variant font-body">Real-time compliance monitoring and project health overview.</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-surface-container-lowest p-6 rounded-xl relative overflow-hidden group shadow-sm">
              <p className="text-on-surface-variant text-sm font-medium mb-1 font-body">Total Projects</p>
              <h4 className="text-4xl font-black text-primary font-headline">{totalProjects}</h4>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl relative overflow-hidden border-b-4 border-secondary/30 shadow-sm">
              <p className="text-on-surface-variant text-sm font-medium mb-1 font-body">On Track</p>
              <h4 className="text-4xl font-black text-primary font-headline">{onTrack}</h4>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl relative overflow-hidden border-b-4 border-error/30 shadow-sm">
              <p className="text-on-surface-variant text-sm font-medium mb-1 font-body">At Risk</p>
              <h4 className="text-4xl font-black text-primary font-headline">{atRisk}</h4>
            </div>
            <div className="bg-primary text-white p-6 rounded-xl relative overflow-hidden shadow-xl shadow-primary/10">
              <p className="text-slate-300 text-sm font-medium mb-1 font-body">RERA Deadlines</p>
              <h4 className="text-4xl font-black font-headline">0</h4>
            </div>
          </div>

          {/* Projects Table */}
          <div className="bg-surface-container-low rounded-2xl overflow-hidden p-1 shadow-sm font-body">
            <div className="bg-surface-container-lowest rounded-xl">
              <div className="px-8 py-6 border-b border-surface-container-low flex justify-between items-center">
                <h5 className="text-lg font-bold text-primary font-headline">Active Project Portfolio</h5>
              </div>
              <div className="overflow-x-auto">
                {projects.length === 0 ? (
                  <div className="p-8 text-center text-on-surface-variant">No projects found. Create one to get started.</div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low/50">
                        <th className="px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Project Name</th>
                        <th className="px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">City</th>
                        <th className="px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Promised Date</th>
                        <th className="px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Overall Progress</th>
                        <th className="px-8 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Compliance Status</th>
                        <th className="px-8 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-low">
                      {projects.map((p: any) => {
                        const totalCom = p.complianceItems.length;
                        const doneCom = p.complianceItems.filter((c: any) => c.status === "COMPLETED").length;
                        const progBadgeColor = doneCom === totalCom && totalCom > 0 ? "bg-secondary-container text-on-secondary-container" : "bg-error-container text-on-error-container";

                        return (
                          <tr key={p.id} className="hover:bg-surface-container-low/20 transition-colors">
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-3">
                                <div>
                                  <Link href={`/projects/${p.id}`} className="font-bold text-primary hover:underline">{p.name}</Link>
                                  <p className="text-xs text-on-surface-variant">{p.type}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5 text-sm text-on-surface-variant font-medium">{p.city}</td>
                            <td className="px-8 py-5 text-sm text-on-surface-variant">{new Date(p.expectedEndDate).toLocaleDateString()}</td>
                            <td className="px-8 py-5">
                              <div className="w-full max-w-[120px]">
                                <div className="flex justify-between text-[10px] font-bold mb-1">
                                  <span>0%</span>
                                </div>
                                <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                                  <div className="h-full bg-secondary w-0"></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${progBadgeColor}`}>
                                {totalCom > 0 ? `${doneCom}/${totalCom} Done` : "No Drafts"}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <Link href={`/projects/${p.id}`} className="text-sm font-bold text-primary hover:underline">View</Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
