import Link from "next/link";
import { getSession } from "@/lib/auth";
import ContactForm from "./ContactForm";

export default async function Contact() {
  const session = await getSession();

  return (
    <div className="bg-background text-on-background font-body min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-black text-[#041627] tracking-tighter font-headline">Vidhivat</Link>
            <div className="hidden md:flex gap-6 items-center">
              <Link className="font-headline font-bold text-lg tracking-tight text-slate-500 hover:text-[#041627] transition-colors" href="/">Home</Link>
              <Link className="font-headline font-bold text-lg tracking-tight text-[#006c49] border-b-2 border-[#006c49] pb-1" href="/contact">Contact</Link>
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

      <main className="pt-32 px-8 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-primary font-headline mb-6">Contact Us</h1>
        <p className="text-lg text-on-surface-variant mb-10">Have questions about Vidhivat? We're here to help you navigate real estate compliance.</p>
        
        <ContactForm />
      </main>
    </div>
  );
}
