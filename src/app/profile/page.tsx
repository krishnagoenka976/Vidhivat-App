"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        router.push("/login");
      });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.name,
          mobile: user.mobile,
          companyName: user.companyName,
          address: user.address,
          reraId: user.reraId,
        }),
      });
      if (!res.ok) throw new Error("Failed to save profile");
      setMessage("Profile saved successfully");
    } catch (err: any) {
      setMessage(err.message || "Error saving profile");
    }
    setSaving(false);
  };

  if (loading) return <div className="p-8">Loading profile...</div>;

  return (
    <div className="text-on-background bg-surface min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-screen-2xl">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-black text-[#041627] tracking-tighter">Vidhivat Profile</span>
            <div className="hidden md:flex items-center gap-6">
              <Link className="font-headline font-bold text-lg tracking-tight text-slate-500 hover:text-primary transition-all" href={user?.role === "DEVELOPER" ? "/dashboard/developer" : user?.role === "ADMIN" ? "/admin" : "/dashboard/buyer"}>Dashboard</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <form action="/api/auth/logout" method="POST">
              <button className="p-2 rounded-full hover:bg-slate-100 transition-colors text-error" title="Logout">
                <span className="material-symbols-outlined">logout</span>
              </button>
            </form>
          </div>
        </div>
        <div className="bg-slate-200/20 h-[1px]"></div>
      </nav>

      <main className="pt-24 pb-12 px-8 max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-black text-primary tracking-tighter font-headline">My Profile</h1>
          <p className="text-on-surface-variant font-medium text-lg mt-2">Manage your account settings and personal information.</p>
        </header>

        <form onSubmit={handleSubmit} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm space-y-6">
          {message && (
            <div className={`p-4 rounded-lg font-bold text-sm ${message.includes("success") ? "bg-secondary-container text-on-secondary-container" : "bg-error/10 text-error"}`}>
              {message}
            </div>
          )}
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">Full Name</label>
              <input 
                type="text" 
                value={user?.name || ""} 
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className="w-full bg-surface-container-low border border-transparent rounded-lg p-3 text-primary font-medium focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">Email Address</label>
              <input 
                type="email" 
                value={user?.email || ""} 
                disabled
                className="w-full bg-surface-container-low opacity-60 border border-transparent rounded-lg p-3 text-primary font-medium cursor-not-allowed"
              />
              <p className="text-[10px] text-on-surface-variant mt-1">Email cannot be changed.</p>
            </div>
            <div>
              <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">Mobile Number</label>
              <input 
                type="text" 
                value={user?.mobile || ""} 
                onChange={(e) => setUser({ ...user, mobile: e.target.value })}
                className="w-full bg-surface-container-low border border-transparent rounded-lg p-3 text-primary font-medium focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">Role</label>
              <div className="w-full bg-surface-container-low border border-transparent rounded-lg p-3 text-primary font-bold">
                {user?.role}
              </div>
            </div>
          </div>

          {user?.role === "DEVELOPER" && (
            <div className="pt-6 mt-6 border-t border-outline-variant/10 space-y-6">
              <h3 className="font-headline font-bold text-xl text-primary">Developer Details</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">Company Name</label>
                  <input 
                    type="text" 
                    value={user?.companyName || ""} 
                    onChange={(e) => setUser({ ...user, companyName: e.target.value })}
                    className="w-full bg-surface-container-low border border-transparent rounded-lg p-3 text-primary font-medium focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">RERA Registration No.</label>
                  <input 
                    type="text" 
                    value={user?.reraId || ""} 
                    onChange={(e) => setUser({ ...user, reraId: e.target.value })}
                    className="w-full bg-surface-container-low border border-transparent rounded-lg p-3 text-primary font-medium focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-widest">Registered Address</label>
                  <textarea 
                    value={user?.address || ""} 
                    onChange={(e) => setUser({ ...user, address: e.target.value })}
                    className="w-full bg-surface-container-low border border-transparent rounded-lg p-3 text-primary font-medium focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                    rows={3}
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <button 
              type="submit" 
              disabled={saving}
              className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all font-headline disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
