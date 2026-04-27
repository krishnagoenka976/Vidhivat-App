import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function BuyerDashboard() {
  const session = await getSession();
  if (!session || session.user.role !== "BUYER") {
    redirect("/login");
  }

  const linkedProjects = await prisma.projectBuyer.findMany({
    where: { userId: session.user.id },
    include: {
      project: {
        include: {
          state: true,
          complianceItems: true,
          progressUpdates: {
            orderBy: { date: 'desc' },
            take: 1
          }
        }
      }
    }
  });

  return (
    <div className="bg-background text-on-background min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md border-b border-surface-container-high">
        <div className="flex justify-between items-center px-8 py-4 mx-auto max-w-7xl">
          <div className="text-2xl font-black text-[#041627] tracking-tighter font-headline">Vidhivat</div>
          <div className="flex items-center space-x-6 text-sm">
             <Link href="/profile" className="font-bold text-on-surface-variant hover:text-primary transition-colors">Profile</Link>
             <a href="/api/auth/logout" className="font-bold text-error border border-error/20 px-4 py-1.5 rounded-full hover:bg-error-container/50 transition-colors">Log Out</a>
          </div>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24 font-body">
        <div className="mb-12">
           <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">My Home Portfolio</h1>
           <p className="text-on-surface-variant font-medium mt-2">Track real-time construction progress and regulatory compliance for your properties.</p>
        </div>

        {linkedProjects.length === 0 ? (
          <div className="bg-surface-container-lowest p-16 rounded-3xl border border-outline-variant/10 shadow-sm text-center">
             <span className="material-symbols-outlined text-outline-variant/40 text-6xl mb-4">maps_home_work</span>
             <h2 className="text-xl font-black font-headline text-primary mb-2">No Properties Linked</h2>
             <p className="text-sm text-on-surface-variant font-medium max-w-sm mx-auto mb-6">You haven't been linked to any construction projects yet. Ensure your developer sends you a Vidhivat Invitation Link.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {linkedProjects.map((link) => {
              const project = link.project;
              const totalItems = project.complianceItems.length;
              const completedItems = project.complianceItems.filter((i: any) => i.status === "COMPLETED").length;
              const repPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
              const latestProgress = project.progressUpdates[0];

              return (
                <Link key={link.id} href={`/dashboard/buyer/projects/${project.id}`} className="group block">
                  <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/10 shadow-sm overflow-hidden hover:shadow-xl hover:border-secondary-container/50 transition-all flex flex-col h-full">
                    
                    {/* Status Header */}
                    <div className="p-6 bg-gradient-to-b from-surface-container-high/30 to-transparent border-b border-outline-variant/5">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                           <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{project.city}, {project.state.code}</div>
                           <h2 className="text-lg font-black font-headline text-primary leading-tight mt-1 group-hover:text-secondary-container transition-colors">{project.name}</h2>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <span className="px-3 py-1 bg-primary text-on-primary rounded text-[10px] font-black uppercase tracking-widest leading-none">
                           Tower {link.towerName || 'N/A'}
                         </span>
                         <span className="px-3 py-1 bg-surface-container-low text-primary border border-outline-variant/10 rounded text-[10px] font-black uppercase tracking-widest leading-none">
                           Flat {link.flatNo || 'N/A'}
                         </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col hover:bg-surface-container-lowest flex-1 gap-6">
                       {/* Compliance Summary */}
                        <div>
                         <div className="flex justify-between items-center mb-1">
                           <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Legal Compliance</span>
                           <span className="text-xs font-black text-secondary">{repPercent}%</span>
                         </div>
                         <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                           <div className="h-full bg-secondary transition-all" style={{ width: `${repPercent}%` }}></div>
                         </div>
                       </div>

                       {/* Timeline Summary */}
                       {latestProgress ? (
                         <div className="bg-surface-container-low/50 p-4 rounded-xl">
                            <div className="text-[10px] font-black uppercase tracking-widest text-secondary mb-1">Latest Update</div>
                            <div className="text-sm font-bold text-primary truncate">{latestProgress.comment}</div>
                            <div className="text-xs text-on-surface-variant mt-1 font-medium">{new Date(latestProgress.date).toLocaleDateString()} • {latestProgress.progressPercent}% Constructed</div>
                         </div>
                       ) : (
                         <div className="bg-surface-container-low/50 p-4 rounded-xl text-center">
                            <span className="text-xs font-bold text-on-surface-variant italic">No construction logs yet.</span>
                         </div>
                       )}

                       <div className="pt-2 mt-auto">
                          <span className="flex items-center text-xs font-black uppercase tracking-widest text-primary group-hover:text-secondary transition-colors gap-1">
                            Enter Transparency Hub
                            <span className="material-symbols-outlined text-[1rem]">arrow_forward</span>
                          </span>
                       </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
