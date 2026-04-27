import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import RiskSummary from "./RiskSummary";

const prisma = new PrismaClient();

export default async function BuyerProjectDetail({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ tab?: string }> }) {
  const { id } = await params;
  const { tab } = await searchParams;
  
  const session = await getSession();
  if (!session || session.user.role !== "BUYER") {
    redirect("/login");
  }

  // Verify the buyer is actually linked to this project
  const access = await prisma.projectBuyer.findUnique({
    where: { projectId_userId: { projectId: id, userId: session.user.id } }
  });

  if (!access) {
    return (
      <div className="min-h-screen flex items-center justify-center font-headline font-black text-error text-2xl">
        Access Denied. You are not mapped to this property.
      </div>
    );
  }

  const project = await prisma.project.findUnique({
    where: { id: id },
    include: {
      state: true,
      complianceItems: { include: { templateItem: true }, orderBy: { templateItem: { name: 'asc' } } },
      progressUpdates: { orderBy: { date: 'desc' } }
    }
  });

  if (!project) return <div>Project Not Found</div>;

  const totalItems = project.complianceItems.length;
  const completed = project.complianceItems.filter((c: any) => c.status === "COMPLETED").length;
  const progressPercent = totalItems > 0 ? Math.round((completed / totalItems) * 100) : 0;
  
  // Prepare data payload for AI Risk Summary
  const summaryPayload = {
    totalItems,
    completed,
    daysAheadOrBehind: 0, // Mock, could calculate based on expectedEndDate vs current progress
    updatesCount: project.progressUpdates.length,
    latestUpdateDate: project.progressUpdates[0]?.date || null
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md border-b border-surface-container-high">
        <div className="flex justify-between items-center px-8 py-4 mx-auto max-w-7xl">
          <div className="text-2xl font-black text-[#041627] tracking-tighter font-headline">Vidhivat<span className="text-secondary text-sm ml-2">Trust</span></div>
          <Link href="/dashboard/buyer" className="px-5 py-2 hover:bg-surface-container-high rounded-full font-bold text-sm transition-colors text-primary font-headline">Back to Portfolio</Link>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24">
        {/* Header Section */}
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <span className="px-3 py-1 bg-primary text-on-primary rounded text-[10px] font-black uppercase tracking-widest leading-none">
                   Tower {access.towerName || 'N/A'}
                 </span>
                 <span className="px-3 py-1 bg-surface-container-low text-primary border border-outline-variant/10 rounded text-[10px] font-black uppercase tracking-widest leading-none">
                   Flat {access.flatNo || 'N/A'}
                 </span>
              </div>
              <h1 className="text-4xl font-black tracking-tighter text-primary font-headline">{project.name}</h1>
              <div className="flex items-center mt-3 text-on-surface-variant">
                <span className="material-symbols-outlined mr-1 text-sm">location_on</span>
                <span className="font-body text-sm font-bold">{project.city}, {project.state.name}</span>
              </div>
            </div>
            
            <div className="w-full md:w-80 font-body">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Legal Readiness</span>
                <span className="text-sm font-bold text-secondary">{progressPercent}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-secondary transition-all" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <div className="text-right mt-2 text-[10px] uppercase font-black tracking-widest text-outline-variant">
                Promised Completion: <span className="text-primary">{new Date(project.expectedEndDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </header>

        {/* AI Risk Assessment Component */}
        <RiskSummary projectId={project.id} data={summaryPayload} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
           
           {/* Section 1: Transparency Ledger */}
           <section>
              <h2 className="text-2xl font-black font-headline text-primary mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">shield</span>
                Transparency Ledger
              </h2>

              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden font-body">
                 {project.complianceItems.length === 0 ? (
                    <div className="p-8 text-center text-sm font-bold text-on-surface-variant">No regulatory records published yet.</div>
                 ) : (
                    <table className="w-full text-left">
                       <thead>
                         <tr className="bg-surface text-on-surface-variant text-[10px] uppercase font-black tracking-widest border-b border-outline-variant/10">
                           <th className="p-4 w-8"></th>
                           <th className="p-4">Document</th>
                           <th className="p-4">Authority</th>
                           <th className="p-4 text-center">Type</th>
                           <th className="p-4 text-right">Verification</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-surface-container-low">
                          {project.complianceItems.map((item: any) => {
                             const isApproved = item.status === "COMPLETED";
                             const isInProgress = item.status === "IN_PROGRESS";
                             return (
                               <tr key={item.id} className="hover:bg-surface-container-low/20 transition-colors">
                                 <td className="p-4 w-8">
                                    <span className={`material-symbols-outlined ${isApproved ? 'text-secondary' : isInProgress ? 'text-primary' : 'text-outline-variant/40'}`}>
                                       {isApproved ? 'verified' : isInProgress ? 'hourglass_top' : 'pending'}
                                    </span>
                                 </td>
                                 <td className="p-4">
                                    <div className={`font-bold text-sm ${isApproved ? 'text-primary' : 'text-on-surface-variant'}`}>{item.templateItem.name}</div>
                                    <div className="text-[10px] text-on-surface-variant/60 mt-1">
                                      Updated: {new Date(item.lastUpdated).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </div>
                                 </td>
                                 <td className="p-4">
                                    <div className="text-xs text-on-surface-variant font-medium max-w-[160px] leading-relaxed">{item.templateItem.authority || "State Authority"}</div>
                                 </td>
                                 <td className="p-4 text-center">
                                    {item.templateItem.isRequired ? (
                                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-error/10 text-error">
                                        Required
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-surface-container-high text-on-surface-variant">
                                        Optional
                                      </span>
                                    )}
                                 </td>
                                 <td className="p-4 text-right w-32">
                                    {item.fileUrl && isApproved ? (
                                       <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1 text-primary hover:text-secondary group">
                                          <span className="text-[10px] font-black uppercase tracking-widest group-hover:underline">View PDF</span>
                                       </a>
                                    ) : isApproved ? (
                                       <span className="text-[10px] font-black tracking-widest uppercase text-secondary">Verified</span>
                                    ) : isInProgress ? (
                                       <span className="text-[10px] font-black tracking-widest uppercase text-primary">Processing</span>
                                    ) : (
                                       <span className="text-[10px] font-black tracking-widest uppercase text-outline-variant">Awaiting</span>
                                    )}
                                 </td>
                               </tr>
                             );
                          })}
                       </tbody>
                    </table>
                 )}
              </div>
           </section>

           {/* Section 2: Construction Updates */}
           <section>
              <h2 className="text-2xl font-black font-headline text-primary mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-fixed-dim">construction</span>
                Construction Log
              </h2>

              <div className="space-y-6">
                {project.progressUpdates.length === 0 ? (
                   <p className="text-sm text-on-surface-variant font-bold italic">No physical progress reported by the developer.</p>
                ) : (
                   project.progressUpdates.map((update: any) => (
                      <div key={update.id} className="relative pl-6 pb-6 border-l-2 border-surface-container-high last:border-transparent last:pb-0">
                         <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-secondary-container ring-4 ring-background"></div>
                         
                         <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">
                           {new Date(update.date).toLocaleDateString()}
                         </div>
                         <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
                           <div className="flex justify-between items-start mb-4">
                              <p className="font-body text-sm font-medium text-primary leading-relaxed">{update.comment}</p>
                              <span className="px-3 py-1 bg-primary/5 text-primary rounded-full text-[10px] font-black">{update.progressPercent}% Built</span>
                           </div>
                           
                           {update.photoUrl && (
                             <img src={update.photoUrl} alt="Construction proof" className="w-full h-40 object-cover rounded-xl mt-4 border border-surface-container-high" />
                           )}
                         </div>
                      </div>
                   ))
                )}
              </div>
           </section>

        </div>
      </main>
    </div>
  );
}
