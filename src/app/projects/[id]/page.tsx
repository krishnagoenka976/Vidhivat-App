import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import UpdateComplianceStatus from "@/components/UpdateComplianceStatus";
import GenerateInvite from "@/components/GenerateInvite";
import AddProgressUpdate from "@/components/AddProgressUpdate";

const prisma = new PrismaClient();

export default async function ProjectDetail({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ tab?: string }> }) {
  const { id } = await params;
  const { tab } = await searchParams;

  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const project = await prisma.project.findUnique({
    where: { id: id },
    include: {
      state: true,
      complianceItems: { include: { templateItem: true }, orderBy: { templateItem: { name: 'asc' } } },
      progressUpdates: { include: { tower: true, milestone: true }, orderBy: { date: 'desc' } },
      buyers: { include: { user: true } },
      invites: { orderBy: { createdAt: 'desc' } }
    }
  });

  if (!project) return <div>Project not found</div>;

  const totalItems = project.complianceItems.length;
  const completed = project.complianceItems.filter((c: any) => c.status === "COMPLETED").length;
  const inProgress = project.complianceItems.filter((c: any) => c.status === "IN_PROGRESS").length;
  const actionRequired = project.complianceItems.filter((c: any) => c.status === "NOT_STARTED").length;

  const progressPercent = totalItems > 0 ? Math.round((completed / totalItems) * 100) : 0;
  const currentTab = tab || "compliance";

  return (
    <div className="bg-background text-on-background min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md border-b border-surface-container-high">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-7xl">
          <div className="text-2xl font-black text-[#041627] tracking-tighter font-headline">Vidhivat</div>
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/developer" className="px-5 py-2 hover:bg-surface-container-high rounded-full font-bold text-sm transition-colors text-primary font-headline">Dashboard</Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24">
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <nav className="flex items-center space-x-2 text-on-surface-variant text-sm mb-2 font-body">
                <Link href="/dashboard/developer" className="hover:text-primary transition-colors">Projects</Link>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <span className="font-bold text-primary">{project.name}</span>
              </nav>
              <h1 className="text-4xl font-black tracking-tighter text-primary font-headline">{project.name}</h1>
              <div className="flex items-center mt-3 text-on-surface-variant">
                <span className="material-symbols-outlined mr-1 text-sm">location_on</span>
                <span className="font-body text-sm font-bold">{project.city}, {project.state.name}</span>
                <span className="mx-3 text-outline-variant">•</span>
                <span className="font-body text-sm font-bold tracking-widest uppercase">Type: {project.type}</span>
              </div>
            </div>
            <div className="w-full md:w-80 font-body">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Compliance Health</span>
                <span className="text-sm font-bold text-secondary">{progressPercent}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-secondary transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
              </div>
              {/* Quick stats */}
              <div className="flex items-center justify-between mt-3 text-[10px] font-black uppercase tracking-widest">
                <span className="text-secondary">{completed} Approved</span>
                <span className="text-primary">{inProgress} In Progress</span>
                <span className="text-error">{actionRequired} Pending</span>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-8 border-b border-surface-container-high font-headline">
          <div className="flex items-center space-x-12 overflow-x-auto whitespace-nowrap">
            <Link href={`?tab=compliance`} className={`pb-4 text-sm font-bold transition-all ${currentTab === "compliance" ? "text-secondary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"}`}>
              Compliance Ledger
            </Link>
            <Link href={`?tab=progress`} className={`pb-4 text-sm font-bold transition-all ${currentTab === "progress" ? "text-secondary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"}`}>
              Progress Tracking
            </Link>
            <Link href={`?tab=buyers`} className={`pb-4 text-sm font-bold transition-all ${currentTab === "buyers" ? "text-secondary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"}`}>
              Buyers & Invites
            </Link>
          </div>
        </section>

        {currentTab === "compliance" && (
          <section className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/15 overflow-hidden font-body">
            <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface-container-low/30 border-b border-outline-variant/10">
              <h3 className="text-lg font-bold text-primary font-headline">Mandatory Compliance Approvals</h3>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-error/60"></span>
                  <span className="text-on-surface-variant">Required</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-outline-variant/40"></span>
                  <span className="text-on-surface-variant">Optional</span>
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              {project.complianceItems.length === 0 ? (
                <div className="p-12 text-center text-on-surface-variant font-bold">No compliance rules generated.</div>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface text-on-surface-variant text-[10px] uppercase font-black tracking-widest border-b border-outline-variant/10">
                      <th className="px-6 py-5">Approval Name</th>
                      <th className="px-6 py-5">Authority</th>
                      <th className="px-4 py-5 text-center">Required</th>
                      <th className="px-6 py-5">Status</th>
                      <th className="px-6 py-5">Document</th>
                      <th className="px-6 py-5">Last Updated</th>
                      {session.user.role === "DEVELOPER" && <th className="px-6 py-5 text-right">Actions</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-low">
                    {project.complianceItems.map((item: any) => {
                      let statusClass = "bg-primary/10 text-primary";
                      let statusLabel = "Action Needed";
                      if (item.status === "COMPLETED") {
                        statusClass = "bg-secondary-container text-on-secondary-container";
                        statusLabel = "Approved";
                      } else if (item.status === "IN_PROGRESS") {
                        statusClass = "bg-surface-container-high text-primary";
                        statusLabel = "In Progress";
                      }

                      return (
                        <tr key={item.id} className="hover:bg-surface-container-low/20 transition-colors">
                          <td className="px-6 py-5">
                            <div className="font-bold text-primary text-sm">{item.templateItem.name}</div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="text-xs text-on-surface-variant font-medium leading-relaxed max-w-[200px]">{item.templateItem.authority || "State Authority"}</div>
                          </td>
                          <td className="px-4 py-5 text-center">
                            {item.templateItem.isRequired ? (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-error/10 text-error">
                                Required
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-surface-container-high text-on-surface-variant">
                                Optional
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-5">
                            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${statusClass}`}>
                              {statusLabel}
                            </span>
                          </td>
                          <td className="px-6 py-5">
                            {item.fileUrl ? (
                              <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-primary hover:text-secondary hover:underline decoration-secondary/30 underline-offset-4 transition-all">
                                <span className="material-symbols-outlined text-xl">description</span>
                                <span className="text-xs font-bold uppercase tracking-wider">View PDF</span>
                              </a>
                            ) : (
                              <span className="text-xs font-bold text-on-surface-variant/50 uppercase tracking-wider">Awaiting Upload</span>
                            )}
                          </td>
                          <td className="px-6 py-5">
                            <span className="text-xs text-on-surface-variant font-medium">
                              {new Date(item.lastUpdated).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </td>
                          {session.user.role === "DEVELOPER" && (
                            <td className="px-6 py-5 text-right">
                              <UpdateComplianceStatus itemId={item.id} currentStatus={item.status} currentUrl={item.fileUrl} />
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {currentTab === "progress" && (
          <section className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-primary font-headline">Construction Timeline</h2>
              <AddProgressUpdate projectId={project.id} />
            </div>
            
            {project.progressUpdates.length === 0 ? (
              <div className="bg-surface-container-lowest p-16 rounded-2xl text-center border border-outline-variant/10 shadow-sm">
                <span className="material-symbols-outlined text-5xl text-outline-variant/50 mb-4 block">construction</span>
                <p className="text-primary font-bold font-headline text-lg">No progress logs recorded.</p>
                <p className="text-on-surface-variant text-sm mt-2 font-body max-w-sm mx-auto">Start logging your construction milestones to keep buyers informed.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {project.progressUpdates.map((update: any) => (
                  <div key={update.id} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/4">
                      <div className="text-primary font-bold font-headline">{new Date(update.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                      <div className="mt-4">
                        <span className="text-[10px] uppercase font-black tracking-widest text-on-surface-variant block mb-1">Completion</span>
                        <span className="text-2xl font-black text-secondary">{update.progressPercent}%</span>
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <p className="text-on-surface font-body leading-relaxed">{update.comment}</p>
                      {update.photoUrl && (
                        <div className="mt-6 aspect-video max-w-md rounded-xl overflow-hidden bg-surface-container">
                          <img src={update.photoUrl} alt="Progress" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {currentTab === "buyers" && (
          <section className="space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10">
              <h2 className="text-xl font-bold font-headline text-primary mb-6">Linked Residents & Investors</h2>
              {project.buyers.length === 0 ? (
                <p className="text-on-surface-variant text-sm font-medium">No buyers have claimed flats in this project yet.</p>
              ) : (
                 <div className="grid grid-cols-1 gap-4">
                    {project.buyers.map((buyer: any) => (
                      <div key={buyer.id} className="flex justify-between items-center p-4 bg-surface-container-low/50 rounded-xl">
                        <div>
                          <div className="font-bold text-primary">{buyer.user.name}</div>
                          <div className="text-xs text-on-surface-variant">{buyer.user.email}</div>
                        </div>
                        <div className="text-right">
                           <div className="text-xs font-black text-primary tracking-widest uppercase">{buyer.towerName || "Any Tower"} - {buyer.flatNo || "Any Flat"}</div>
                           <div className="text-[10px] text-on-surface-variant font-bold mt-1">Joined: {new Date(buyer.linkedAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                    ))}
                 </div>
              )}
            </div>

            <div className="bg-surface-container-high/30 p-8 rounded-2xl border border-outline-variant/10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
                <div>
                  <h2 className="text-xl font-bold font-headline text-primary">Pending Invitations</h2>
                  <p className="text-sm text-on-surface-variant mt-1 max-w-md">Generate secure invite links to directly onboard buyers to their specific flats.</p>
                </div>
                <GenerateInvite projectId={project.id} />
              </div>

              {project.invites.length > 0 && (
                <table className="w-full text-left font-body text-sm">
                  <thead>
                    <tr className="text-[10px] uppercase font-black text-on-surface-variant tracking-widest border-b border-outline-variant/10">
                      <th className="pb-3">Email Target</th>
                      <th className="pb-3">Allocation</th>
                      <th className="pb-3">Invite Link</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-low">
                    {project.invites.map((inv: any) => (
                      <tr key={inv.id}>
                        <td className="py-4 font-bold text-primary">{inv.email}</td>
                        <td className="py-4 font-medium text-on-surface-variant">{inv.towerName || 'N/A'} {inv.flatNo ? `(${inv.flatNo})` : ''}</td>
                        <td className="py-4">
                          <span className="font-mono text-[10px] text-secondary-container bg-primary/95 px-3 py-1.5 rounded inline-block truncate max-w-[200px] mt-2 select-all relative group">
                            {`http://localhost:3000/invite/${inv.token}`}
                          </span>
                        </td>
                        <td className="py-4">
                           {inv.used ? (
                             <span className="text-[10px] tracking-widest font-black uppercase text-secondary">Claimed</span>
                           ) : (
                             <span className="text-[10px] tracking-widest font-black uppercase text-outline">Pending</span>
                           )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
