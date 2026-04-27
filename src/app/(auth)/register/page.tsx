"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"DEVELOPER" | "BUYER">("DEVELOPER");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    companyName: "",
    reraId: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role, address: "" }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to register");
      }

      const searchParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
      searchParams.set("registered", "true");
      router.push(`/login?${searchParams.toString()}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-background min-h-screen flex flex-col relative overflow-x-hidden">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-container-low"></div>
        <img
          className="absolute inset-0 object-cover opacity-5 mix-blend-multiply grayscale"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGT1XZVWLOHToOSBCCyva9T9sQZomyj1W5A4oIxzXTx9-mc-6rM122oaQOLLkOhEifsSyaWRuxo-qhqP-5JH4S7he0fvhhagNNa6W-mMLtGlzlpHsJ7CG8vA3x2sWsl2JC_ZDxhyW119nHpJnjSj2wrwUrJWsITsJKXHfAvbG47bBKGDk4U2PCm3GsmNko9KsDuSY0IQh1KDWknQC0LSUss9oLQWs1Ni3AzhHNL3vNuqBPsPf45at21nUF9rx0UgkNNB60ohYRXZ4"
          alt="Background"
        />
      </div>

      <main className="relative z-10 flex-grow flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[480px]">
          <div className="text-center mb-10">
            <h1 className="font-headline font-black text-4xl text-primary tracking-tighter mb-2">Vidhivat</h1>
            <p className="font-headline font-semibold text-on-surface-variant tracking-wide uppercase text-xs">The Digital Ledger for Real Estate Compliance</p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-[0px_12px_32px_rgba(11,28,48,0.06)] overflow-hidden border border-outline-variant/10">
            <div className="flex bg-surface-container-low p-1.5 m-6 rounded-lg">
              <button
                onClick={() => setRole("DEVELOPER")}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-all duration-200 ${
                  role === "DEVELOPER"
                    ? "bg-surface-container-lowest text-primary shadow-sm ring-1 ring-black/5"
                    : "text-on-surface-variant hover:text-primary"
                }`}
                type="button"
              >
                Developer
              </button>
              <button
                onClick={() => setRole("BUYER")}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-all duration-200 ${
                  role === "BUYER"
                    ? "bg-surface-container-lowest text-primary shadow-sm ring-1 ring-black/5"
                    : "text-on-surface-variant hover:text-primary"
                }`}
                type="button"
              >
                Buyer
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-8 pb-10 space-y-6">
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold font-headline uppercase tracking-wider text-on-surface-variant ml-1">Full Name</label>
                    <div className="relative">
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-4 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm font-medium placeholder:text-outline-variant"
                        placeholder="e.g. Rahul Sharma"
                        type="text"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold font-headline uppercase tracking-wider text-on-surface-variant ml-1">Email Address</label>
                    <div className="relative">
                      <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-4 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm font-medium placeholder:text-outline-variant"
                        placeholder="name@company.com"
                        type="email"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold font-headline uppercase tracking-wider text-on-surface-variant ml-1">Mobile Number</label>
                    <div className="relative">
                      <input
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full pl-4 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm font-medium placeholder:text-outline-variant"
                        placeholder="+91 98765 43210"
                        type="tel"
                        required
                      />
                    </div>
                  </div>
                </div>

                {role === "DEVELOPER" && (
                  <div className="pt-2 space-y-4">
                    <div className="h-px bg-outline-variant/10 w-full"></div>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold font-headline uppercase tracking-wider text-on-surface-variant ml-1">Company Name</label>
                        <div className="relative">
                          <input
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            className="w-full pl-4 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm font-medium placeholder:text-outline-variant"
                            placeholder="Real Estate Enterprises"
                            type="text"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold font-headline uppercase tracking-wider text-on-surface-variant ml-1">RERA Registration Number</label>
                        <div className="relative">
                          <input
                            name="reraId"
                            value={formData.reraId}
                            onChange={handleChange}
                            className="w-full pl-4 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm font-medium placeholder:text-outline-variant"
                            placeholder="PRM/KA/RERA/1251/..."
                            type="text"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold font-headline uppercase tracking-wider text-on-surface-variant ml-1">Password</label>
                  <div className="relative">
                    <input
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-4 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm font-medium placeholder:text-outline-variant"
                      placeholder="••••••••"
                      type="password"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                type="submit"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>

              <p className="text-center text-sm font-medium text-on-surface-variant">
                Already have an account?{" "}
                <a
                  href="/login"
                  onClick={(e) => {
                    e.preventDefault();
                    router.push(`/login${typeof window !== 'undefined' ? window.location.search : ''}`);
                  }}
                  className="text-primary font-bold hover:underline underline-offset-4 decoration-2 decoration-secondary-container transition-all"
                >
                  Sign In
                </a>
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
