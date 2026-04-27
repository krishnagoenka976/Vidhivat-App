import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function AdminMessages() {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  // Fetch all contact messages
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' }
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
             <Link href="/admin" className="font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">dashboard</span>
                Active Portfolio
             </Link>
             <Link href="/admin/config" className="font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">settings</span>
                State Configurations
             </Link>
             <Link href="/admin/messages" className="font-bold text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">mail</span>
                Inbound Leads
             </Link>
             <a href="/api/auth/logout" className="font-bold text-error border border-error/20 px-4 py-1.5 rounded-full hover:bg-error-container/50 transition-colors">Log Out</a>
          </div>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24 font-body">
        <header className="mb-12">
           <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">Inbound Leads & Queries</h1>
           <p className="text-on-surface-variant font-medium mt-2">Manage contact requests from prospective developers and enterprise clients.</p>
        </header>

        <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-lg">
           <h2 className="text-xl font-headline font-bold text-primary mb-6">Recent Messages</h2>
           <div className="overflow-x-auto">
              {messages.length === 0 ? (
                <p className="text-slate-500 italic py-4">No inbound leads have been submitted yet.</p>
              ) : (
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-outline-variant/10 text-xs tracking-widest uppercase text-on-surface-variant bg-surface-container-low/50">
                           <th className="py-4 px-4 font-bold">Date Received</th>
                           <th className="py-4 px-4 font-bold">Contact Name</th>
                           <th className="py-4 px-4 font-bold">Message Content</th>
                           <th className="py-4 px-4 font-bold">Status</th>
                           <th className="py-4 px-4 font-bold uppercase tracking-widest relative"><span className="absolute right-8 top-4">Action</span></th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-outline-variant/10">
                        {messages.map((msg) => (
                           <tr key={msg.id} className="hover:bg-surface-container-low/30 transition-colors group">
                              <td className="py-4 px-4 font-medium text-sm text-[#041627]">{new Date(msg.createdAt).toLocaleDateString()}</td>
                              <td className="py-4 px-4 text-sm font-semibold text-primary">{msg.name}</td>
                              <td className="py-4 px-4 text-sm text-on-surface-variant min-w-[300px] max-w-md">
                                <div className="line-clamp-2">{msg.message}</div>
                              </td>
                              <td className="py-4 px-4">
                                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] uppercase font-bold tracking-widest rounded-full">{msg.status}</span>
                              </td>
                              <td className="py-4 px-4 text-right">
                                 <a 
                                   href={`mailto:${msg.email}?subject=Re: Your inquiry to Vidhivat`}
                                   className="text-xs font-bold text-white bg-primary px-4 py-2 rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors inline-block whitespace-nowrap"
                                 >
                                   Contact via Email
                                 </a>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
              )}
           </div>
        </div>
      </main>
    </div>
  );
}
