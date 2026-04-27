import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import StateConfigForm from "./StateConfigForm";

const prisma = new PrismaClient();

export default async function AdminConfig() {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const states = await prisma.state.findMany({
    include: {
      templates: {
        include: { templateItems: true }
      }
    }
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
             <Link href="/admin" className="font-bold text-on-surface-variant hover:text-primary transition-colors">Overview</Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24 font-body">
        <header className="mb-12">
           <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">Regional Configurations</h1>
           <p className="text-on-surface-variant font-medium mt-2">Map new Indian states, setup custom RERA compliance checklists, and establish legal frameworks.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Form Section */}
           <section className="lg:col-span-1">
              <div className="bg-surface p-6 rounded-2xl border border-outline-variant/10 shadow-lg sticky top-32">
                 <h2 className="text-xl font-black font-headline text-primary mb-1">Add State Jurisdiction</h2>
                 <p className="text-xs text-on-surface-variant mb-6 font-medium">Create a new State entity and build its baseline Regulatory Template.</p>
                 <StateConfigForm />
              </div>
           </section>

           {/* Listed States Section */}
           <section className="lg:col-span-2 space-y-6">
              {states.length === 0 ? (
                 <div className="bg-surface-container-lowest p-12 text-center rounded-2xl border border-outline-variant/10 text-on-surface-variant font-bold">
                    No State Configurations Map Found.
                 </div>
              ) : (
                 states.map(state => (
                    <div key={state.id} className="bg-surface-container-lowest overflow-hidden rounded-2xl shadow-sm border border-outline-variant/10">
                       <div className="p-6 bg-surface-container-low/30 border-b border-outline-variant/10 flex justify-between items-center">
                          <div>
                             <div className="font-black font-headline text-primary text-xl flex items-center gap-2">
                               {state.name}
                               <span className="px-2 py-1 bg-surface-container-high text-primary rounded text-[10px] uppercase tracking-widest font-black leading-none">{state.code}</span>
                             </div>
                          </div>
                          <span className="text-[10px] font-black tracking-widest uppercase text-secondary">{state.templates.length} Compliance Templates</span>
                       </div>

                       <div className="p-6 space-y-6">
                          {state.templates.map(template => (
                             <div key={template.id} className="border border-surface-container-high rounded-xl p-4">
                                <div className="flex justify-between items-center mb-3">
                                   <div className="font-bold text-primary font-headline">{template.name}</div>
                                   <div className="text-[10px] font-black tracking-widest uppercase text-outline-variant bg-surface-container px-2 py-1 rounded">{template.frequency} Audit</div>
                                </div>
                                
                                {template.templateItems.length === 0 ? (
                                   <p className="text-xs italic text-on-surface-variant">No rules assigned.</p>
                                ) : (
                                   <ul className="space-y-2">
                                      {template.templateItems.map(item => (
                                         <li key={item.id} className="flex items-start gap-2 text-sm bg-surface-container-lowest p-2 rounded">
                                            <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
                                            <div>
                                              <span className="font-bold text-primary block">{item.name}</span>
                                              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-black">{item.isRequired ? "Mandatory Legal" : "Optional"}</span>
                                            </div>
                                         </li>
                                      ))}
                                   </ul>
                                )}
                             </div>
                          ))}
                       </div>
                    </div>
                 ))
              )}
           </section>

        </div>
      </main>
    </div>
  );
}
