"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to login");
      }
      
      const { user } = await res.json();
      
      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
      if (callbackUrl) {
        router.push(callbackUrl);
        return;
      }

      if (user.role === "ADMIN") {
        router.push("/admin");
      } else if (user.role === "DEVELOPER") {
        router.push("/dashboard/developer");
      } else {
        router.push("/dashboard/buyer");
      }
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
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 rounded-full bg-secondary/5 blur-3xl"></div>
      </div>

      <main className="relative z-10 flex-grow flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[480px]">
          <div className="text-center mb-10">
            <h1 className="font-headline font-black text-4xl text-primary tracking-tighter mb-2">Vidhivat</h1>
            <p className="font-headline font-semibold text-on-surface-variant tracking-wide uppercase text-xs">The Digital Ledger for Real Estate Compliance</p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-[0px_12px_32px_rgba(11,28,48,0.06)] overflow-hidden border border-outline-variant/10">
            <div className="p-6 text-center border-b border-outline-variant/10 bg-surface-container-low/50">
              <h2 className="text-lg font-headline font-bold text-primary">Sign In</h2>
            </div>
            <form onSubmit={handleSubmit} className="px-8 pt-8 pb-10 space-y-6">
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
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
              </div>

              <button
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                type="submit"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

              <p className="text-center text-sm font-medium text-on-surface-variant">
                Don't have an account?{" "}
                <a 
                  href="/register"
                  onClick={(e) => {
                    e.preventDefault();
                    router.push(`/register${typeof window !== 'undefined' ? window.location.search : ''}`);
                  }}
                  className="text-primary font-bold hover:underline underline-offset-4 decoration-2 decoration-secondary-container transition-all"
                >
                  Sign Up
                </a>
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
