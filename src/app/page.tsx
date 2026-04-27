import Link from "next/link";
import { getSession } from "@/lib/auth";

export default async function Home() {
  const session = await getSession();

  return (
    <div className="bg-background text-on-background font-body selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-black text-[#041627] tracking-tighter font-headline">Vidhivat</span>
            <div className="hidden md:flex gap-6 items-center">
              <Link className="font-headline font-bold text-lg tracking-tight text-[#006c49] border-b-2 border-[#006c49] pb-1" href="/">Home</Link>
              <Link className="font-headline font-bold text-lg tracking-tight text-slate-500 hover:text-[#041627] transition-colors" href="/about">About</Link>
              <Link className="font-headline font-bold text-lg tracking-tight text-slate-500 hover:text-[#041627] transition-colors" href="/contact">Contact</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {session ? (
              <Link 
                href="/dashboard"
                className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all font-headline"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link 
                  href="/login"
                  className="px-6 py-2 text-primary font-bold hover:bg-surface-container-high rounded-lg transition-all font-headline"
                >
                  Log In
                </Link>
                <Link 
                  href="/register"
                  className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all font-headline"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="bg-slate-200/20 h-[1px]"></div>
      </nav>

      <main className="pt-24">
        <section id="home" className="relative px-8 py-20 lg:py-32 max-w-7xl mx-auto overflow-hidden">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-7 flex flex-col justify-center">
              <h1 className="font-headline text-5xl lg:text-7xl font-extrabold text-primary tracking-tighter leading-[1.1] mb-6">
                Automate Real Estate <span className="text-secondary">Compliance</span> Across India.
              </h1>
              <p className="text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed font-body">
                Empowering Builders, Buyers, and Admins with real-time RERA tracking and project transparency. The Digital Ledger for modern development.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-semibold rounded-lg shadow-lg hover:opacity-90 transition-all active:scale-95 font-body">
                  Get Started
                </Link>
                <Link href="#features" className="px-8 py-4 bg-surface-container-highest text-primary font-semibold rounded-lg hover:bg-surface-container-high transition-all font-body">
                  How it Works
                </Link>
              </div>
            </div>
            <div className="hidden lg:block col-span-5 relative">
              <div className="absolute -inset-4 bg-secondary-container/20 rounded-3xl -rotate-2"></div>
              <div className="relative bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/10 overflow-hidden aspect-[4/5]">
                <img className="w-full h-full object-cover" alt="modern skyscraper architecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9Ap_8c41ZnCApmdrrRkgDoHMzkXzZdTBH4ZMvh5cmaMYU10HXxNyUETkaCCjRLQGB0lKGNy2BZ5Od3JirlorytniRlDz5YRPgjNYrSsRO9L6DVMYNfs9nGOMASso4XCchdcmE6_kPPsnXICt5ZjNBcpgYoeDG6TM3xZFg-17K5D0v9TB9ldJc_6aniXR7MrzrzpfKwze1KWx6BeQ2TEdlzTfkvufvuZFrmZER2rUI7M_W4Q3Ff6eZIH_Q4yeUFd3yNEYbHLj8EqY"/>
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface/80 backdrop-blur-md rounded-xl border border-white/20">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-1 font-body">RERA Status</p>
                      <p className="text-2xl font-headline font-extrabold text-primary">On Track</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low py-12 px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="font-headline font-bold text-primary opacity-60 text-lg uppercase tracking-widest">Trusted by 500+ builders</p>
            <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
              <div className="h-8 w-32 bg-primary rounded"></div>
              <div className="h-8 w-24 bg-primary rounded"></div>
              <div className="h-8 w-40 bg-primary rounded"></div>
              <div className="h-8 w-28 bg-primary rounded"></div>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 px-8 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-headline text-4xl font-extrabold text-primary tracking-tight mb-4">Precision Primitives for Compliance</h2>
            <div className="w-24 h-1.5 bg-secondary rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-2xl group border border-outline-variant/5 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row gap-10 items-center">
                <div className="flex-1">
                  <h3 className="text-2xl font-headline font-bold text-primary mb-4">Regulatory Compliance</h3>
                  <p className="text-on-surface-variant leading-relaxed font-body">Automated tracking of RERA filing deadlines, quarterly updates, and legal documentation. We ensure you never miss a critical filing window with proactive alerts.</p>
                </div>
                <div className="flex-1 bg-surface-container-low p-6 rounded-xl w-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-secondary"></div>
                        <span className="text-sm font-medium font-body">Q3 Compliance Report</span>
                      </div>
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-tighter">Verified</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-dashed border-outline-variant/30">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-error"></div>
                        <span className="text-sm font-medium font-body">Environmental Clearance</span>
                      </div>
                      <span className="text-[10px] font-bold text-error uppercase tracking-tighter">Pending</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary p-10 rounded-2xl text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-headline font-bold mb-4">Progress Tracking</h3>
                <p className="text-slate-400 leading-relaxed font-body">Visual milestones for buyers and admins. Synchronized photo updates and construction phase validation.</p>
              </div>
              <div className="mt-8">
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-secondary-container"></div>
                </div>
                <div className="flex justify-between mt-2 text-xs font-bold text-slate-400 font-body">
                  <span>PHASE 3: PLINTH</span>
                  <span>75% COMPLETE</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 bg-gradient-to-br from-[#1a2b3c] to-primary p-10 rounded-2xl relative flex flex-col justify-center items-center text-center mt-12">
              <h3 className="text-3xl font-headline font-extrabold text-white mb-4">Ready to secure your portfolio?</h3>
              <p className="text-slate-300 max-w-lg mb-8 font-body">Join the elite circle of builders leveraging automated compliance to build trust and accelerate sales.</p>
              <Link href="/contact" className="px-6 py-3 bg-secondary-container text-on-secondary-container font-bold rounded-lg hover:opacity-90 transition-all font-body">Request Demo</Link>
            </div>
          </div>
        </section>

        <section id="about" className="py-24 bg-surface px-8 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary-container/30 rounded-full blur-3xl"></div>
                <img className="rounded-2xl shadow-2xl relative z-10" alt="minimalist and professional modern boardroom interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7q3eEKjDxPEyUh2gnIRtlsf_nF8mEAfTvOuWJn1r7_7CYpIW-Ij5ukUh-zQ1W_wazakaO19QMW_J4eGDxMX_5hht4NGRcTcNCCEjYYFCN6PSuCeFMcymj5lcu9m-7ofaarXDQgXToxcfRXZJIPXoONv_8bP7DS3DK2Rd5wK3EJk2MmSi6xNDyV3zRQqAIMs80_WX2PfO4ZZSD1l9pfGCFciDs8ijoaEfxaekHRfoLzWhjVIYppZi1ZmMzwWvXYYnC7s-VlcjFyRg"/>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="font-headline text-4xl font-extrabold text-primary mb-6">Integrity by Design.</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-8 font-body">
                Vidhivat was born from a simple realization: real estate development in India is a feat of engineering, but its compliance is a feat of endurance. We bridge the gap between regulatory mandates and on-ground reality with a platform that translates complex legal frameworks into actionable data.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#041627] py-12 px-8 border-t border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-headline font-bold text-white text-xl">Vidhivat</span>
            <p className="font-body text-xs tracking-wide uppercase text-slate-300">© 2024 Vidhivat Compliance. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <Link className="font-body text-xs tracking-wide uppercase text-slate-500 hover:text-white transition-colors" href="#">Privacy Policy</Link>
            <Link className="font-body text-xs tracking-wide uppercase text-slate-500 hover:text-white transition-colors" href="#">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
