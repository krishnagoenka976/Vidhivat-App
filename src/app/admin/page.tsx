import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  // Fetch critical platform stats
  const totalUsers = await prisma.user.count();
  const totalProjects = await prisma.project.count();
  const developers = await prisma.user.count({ where: { role: "DEVELOPER" } });
  
  const projects = await prisma.project.findMany({
    include: {
      developer: true,
      state: true,
      complianceItems: true
    },
    orderBy: { createdAt: 'desc' },
    take: 10
  });

  return (
    <div className="bg-background text-on-background min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md border-b border-surface-container-high">
        <div className="flex justify-between items-center px-8 py-4 mx-auto max-w-7xl">
          <div className="text-2xl font-black text-[#041627] tracking-tighter font-headline flex items-center gap-2">
            Vidhivat
            <span className="px-2 py-0.5 bg-error-container text-on-error-container text-[10px] uppercase rounded tracking-widest leading-none">Admin</span>
          </div>
          <div className="flex items-center space-x-6 text-sm">
             <Link href="/admin" className="font-bold text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">dashboard</span>
                Active Portfolio
             </Link>
             <Link href="/admin/config" className="font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">settings</span>
                State Configurations
             </Link>
             <Link href="/admin/messages" className="font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">mail</span>
                Inbound Leads
             </Link>
             <a href="/api/auth/logout" className="font-bold text-error border border-error/20 px-4 py-1.5 rounded-full hover:bg-error-container/50 transition-colors">Log Out</a>
          </div>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24 font-body">
        <header className="mb-12">
           <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">System Overview</h1>
           <p className="text-on-surface-variant font-medium mt-2">Manage all registered developers, projects, and global platform states.</p>
        </header>

        {/* Global KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex items-center justify-between">
              <div>
                 <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Total Users</div>
                 <div className="text-3xl font-black text-primary font-headline">{totalUsers}</div>
              </div>
              <span className="material-symbols-outlined text-4xl text-primary/20">group</span>
           </div>
           <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex items-center justify-between">
              <div>
                 <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Active Developers</div>
                 <div className="text-3xl font-black text-secondary font-headline">{developers}</div>
              </div>
              <span className="material-symbols-outlined text-4xl text-secondary/20">domain</span>
           </div>
           <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex items-center justify-between">
              <div>
                 <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Total Projects</div>
                 <div className="text-3xl font-black text-primary font-headline">{totalProjects}</div>
              </div>
              <span className="material-symbols-outlined text-4xl text-primary/20">real_estate_agent</span>
           </div>
        </div>

        {/* Recent Projects Table */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
           <div className="p-6 border-b border-outline-variant/5 bg-surface-container-low/30">
              <h2 className="text-lg font-black font-headline text-primary">All Platform Projects <span className="text-on-surface-variant font-body font-normal text-sm ml-2">(Latest 10)</span></h2>
           </div>
           {projects.length === 0 ? (
              <div className="p-12 text-center text-sm font-bold text-on-surface-variant">No projects registered on the platform.</div>
           ) : (
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-surface text-on-surface-variant text-[10px] uppercase font-black tracking-widest border-b border-outline-variant/10">
                         <th className="px-6 py-4">Project Map</th>
                         <th className="px-6 py-4">Developer (Owner)</th>
                         <th className="px-6 py-4">State Rules</th>
                         <th className="px-6 py-4">Health</th>
                         <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-surface-container-low text-sm">
                      {projects.map(p => {
                         const total = p.complianceItems.length;
                         const comp = p.complianceItems.filter((i:any) => i.status === "COMPLETED").length;
                         const pert = total > 0 ? Math.round((comp / total) * 100) : 0;

                         return (
                            <tr key={p.id} className="hover:bg-surface-container-low/20 transition-colors">
                               <td className="px-6 py-4">
                                  <div className="font-bold text-primary">{p.name}</div>
                                  <div className="text-xs text-on-surface-variant">{p.city}</div>
                               </td>
                               <td className="px-6 py-4">
                                  <div className="font-bold text-primary">{p.developer.name}</div>
                                  <div className="text-[10px] font-mono text-on-surface-variant">{p.developer.email}</div>
                               </td>
                               <td className="px-6 py-4">
                                  <span className="px-2.5 py-1 bg-surface-container-high text-primary rounded text-[10px] font-black tracking-widest uppercase">
                                     {p.state.code}
                                  </span>
                               </td>
                               <td className="px-6 py-4">
                                  <div className="font-bold text-secondary">{pert}%</div>
                               </td>
                               <td className="px-6 py-4 text-right">
                                  <Link href={`/projects/${p.id}`} className="text-[10px] font-black uppercase text-primary tracking-widest hover:underline">View</Link>
                               </td>
                            </tr>
                         )
                      })}
                   </tbody>
                </table>
             </div>
           )}
        </section>

      </main>
    </div>
  );
}
