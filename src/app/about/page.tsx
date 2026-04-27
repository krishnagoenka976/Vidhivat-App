import Link from "next/link";
import { getSession } from "@/lib/auth";

export default async function About() {
  const session = await getSession();

  return (
    <div className="bg-background text-on-background font-body min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-black text-[#041627] tracking-tighter font-headline">Vidhivat</Link>
            <div className="hidden md:flex gap-6 items-center">
              <Link className="font-headline font-bold text-lg tracking-tight text-slate-500 hover:text-[#041627] transition-colors" href="/">Home</Link>
              <Link className="font-headline font-bold text-lg tracking-tight text-[#006c49] border-b-2 border-[#006c49] pb-1" href="/about">About</Link>
              <Link className="font-headline font-bold text-lg tracking-tight text-slate-500 hover:text-[#041627] transition-colors" href="/contact">Contact</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {session ? (
              <Link href="/dashboard" className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all font-headline">Dashboard</Link>
            ) : (
              <Link href="/login" className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all font-headline">Log In</Link>
            )}
          </div>
        </div>
        <div className="bg-slate-200/20 h-[1px]"></div>
      </nav>

      <main className="pt-32 px-8 max-w-4xl mx-auto pb-24">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-primary font-headline mb-6">About Vidhivat</h1>
        <p className="text-xl text-on-surface-variant mb-12 leading-relaxed">
          The Digital Ledger for Real Estate Compliance. We are transforming how real estate professionals meet regulatory frameworks across Pan-India by digitizing and centralizing RERA rules and document tracking.
        </p>
        
        <div className="grid md:grid-cols-2 gap-12 mt-16">
          <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4">gavel</span>
            <h3 className="text-2xl font-bold font-headline mb-3 text-primary">Compliance First</h3>
            <p className="text-on-surface-variant font-medium">Navigating government mandates is hard. Our platform keeps your specific state rules updated natively, acting as an automated compliance officer.</p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4">handshake</span>
            <h3 className="text-2xl font-bold font-headline mb-3 text-primary">Buyer Transparency</h3>
            <p className="text-on-surface-variant font-medium">Earn buyer trust instantly. Our read-only dashboards for home buyers offer immediate updates on key approvals and construction progress, minimizing back-and-forth concerns.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
