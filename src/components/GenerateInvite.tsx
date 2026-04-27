"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GenerateInvite({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      projectId,
      email: formData.get("email"),
      towerName: formData.get("towerName"),
      flatNo: formData.get("flatNo"),
    };

    try {
      const res = await fetch("/api/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to generate invite");
      
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to generate invite link.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="px-6 py-2.5 bg-gradient-to-r from-secondary to-secondary-container text-on-secondary-container font-black tracking-widest text-xs uppercase rounded-lg hover:shadow-lg hover:opacity-90 transition-all font-headline"
      >
        + Generate Invite Link
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-surface p-8 rounded-2xl max-w-md w-full shadow-2xl border border-outline-variant/20 font-body">
        <h3 className="text-xl font-black font-headline text-primary mb-2">Create Secure Invite</h3>
        <p className="text-sm text-on-surface-variant font-medium mb-6 leading-relaxed">The linked user will be able to track construction and legal documents for their specific unit forever.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black tracking-widest text-on-surface-variant mb-2 uppercase">Buyer Email</label>
            <input type="email" name="email" required placeholder="investor@example.com" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary focus:ring-2 focus:ring-secondary text-sm font-bold"/>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black tracking-widest text-on-surface-variant mb-2 uppercase">Tower (Optional)</label>
              <input type="text" name="towerName" placeholder="e.g. Tower A" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary focus:ring-2 focus:ring-secondary text-sm font-bold"/>
            </div>
            <div>
              <label className="block text-[10px] font-black tracking-widest text-on-surface-variant mb-2 uppercase">Flat (Optional)</label>
              <input type="text" name="flatNo" placeholder="e.g. 804" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary focus:ring-2 focus:ring-secondary text-sm font-bold"/>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-outline-variant/10 flex justify-end space-x-3">
            <button type="button" onClick={() => setIsOpen(false)} className="px-5 py-2.5 font-bold text-sm text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-high rounded-lg">Cancel</button>
            <button type="submit" disabled={loading} className="px-6 py-2.5 bg-primary text-white font-black tracking-widest uppercase text-[10px] rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
              {loading ? "Generating..." : "Generate Magic Link"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
