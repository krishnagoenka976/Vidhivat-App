"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProgressUpdate({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const comment = formData.get("comment") as string;
    const progressPercent = parseInt(formData.get("progressPercent") as string, 10);
    
    let photoUrl = null;

    try {
      if (file) {
        const fileData = new FormData();
        fileData.append("file", file);
        const uploadRes = await fetch("/api/upload", { method: "POST", body: fileData });
        if (!uploadRes.ok) throw new Error("File upload failed");
        const uploadData = await uploadRes.json();
        photoUrl = uploadData.url;
      }

      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, comment, progressPercent, photoUrl }),
      });

      if (!res.ok) throw new Error("Failed to post progress");
      
      setIsOpen(false);
      setFile(null);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to save progress update.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="px-6 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white font-bold text-sm rounded-lg hover:opacity-90 transition-all font-headline shadow-lg shadow-primary/20 flex items-center gap-2"
      >
        <span className="material-symbols-outlined text-sm">add_circle</span>
        Log Update
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-surface p-8 rounded-2xl max-w-lg w-full shadow-2xl border border-outline-variant/20 font-body">
        <h3 className="text-xl font-black font-headline text-primary mb-2">Log Construction Progress</h3>
        <p className="text-sm text-on-surface-variant font-medium mb-6 leading-relaxed">Buyers and Admins will view this post sequentially on their tracking timeline.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black tracking-widest text-on-surface-variant mb-2 uppercase">Completion %</label>
            <input type="number" name="progressPercent" min="0" max="100" required defaultValue="50" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary focus:ring-2 focus:ring-secondary text-lg font-bold"/>
          </div>

          <div>
            <label className="block text-[10px] font-black tracking-widest text-on-surface-variant mb-2 uppercase">Field Notes / Activity</label>
            <textarea name="comment" required rows={3} placeholder="e.g., Excavation phase 2 completed today." className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary focus:ring-2 focus:ring-secondary text-sm font-bold resize-none"/>
          </div>

          <div>
            <label className="block text-[10px] font-black tracking-widest text-on-surface-variant mb-2 uppercase">Proof Photo (Optional)</label>
            <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} className="w-full text-sm text-on-surface-variant file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:uppercase file:tracking-widest file:font-black file:bg-surface-container-high file:text-primary hover:file:bg-surface-container-highest cursor-pointer"/>
          </div>

          <div className="mt-8 pt-4 border-t border-outline-variant/10 flex justify-end space-x-3">
            <button type="button" onClick={() => setIsOpen(false)} className="px-5 py-2.5 font-bold text-sm text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-high rounded-lg">Cancel</button>
            <button type="submit" disabled={loading} className="px-6 py-2.5 bg-secondary text-on-secondary font-black tracking-widest uppercase text-[10px] rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
              {loading ? "Publishing Log..." : "Publish to Timeline"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
