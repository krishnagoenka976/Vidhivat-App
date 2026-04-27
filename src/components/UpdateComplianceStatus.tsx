"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UpdateComplianceStatus({ itemId, currentStatus, currentUrl }: { itemId: string, currentStatus: string, currentUrl: string | null }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState(currentStatus);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    let newUrl = currentUrl;

    try {
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
        if (!uploadRes.ok) throw new Error("File upload failed");
        const uploadData = await uploadRes.json();
        newUrl = uploadData.url;
      }

      const res = await fetch(`/api/compliance/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, fileUrl: newUrl }),
      });

      if (!res.ok) throw new Error("Status update failed");
      
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to update status.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="px-3 py-1.5 hover:bg-surface-container-high rounded-full transition-colors text-primary text-xs font-bold uppercase tracking-wider underline"
      >
        Update
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-surface p-8 rounded-2xl max-w-md w-full shadow-2xl border border-outline-variant/20 font-body">
        <h3 className="text-xl font-bold font-headline text-primary mb-4">Update Requirement</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="w-full bg-surface-container-low border-none rounded-lg p-3 text-primary font-medium focus:ring-2 focus:ring-secondary text-sm">
              <option value="NOT_STARTED">Action Required</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Upload Document</label>
            <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} className="w-full text-sm text-on-surface-variant file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-surface-container-high file:text-primary hover:file:bg-surface-container-highest cursor-pointer"/>
          </div>
        </div>

        <div className="mt-8 flex justify-end space-x-3">
          <button onClick={() => setIsOpen(false)} className="px-4 py-2 font-bold text-sm text-on-surface-variant hover:text-primary transition-colors">Cancel</button>
          <button onClick={handleUpdate} disabled={loading} className="px-6 py-2 bg-primary text-white font-bold text-sm rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Saving..." : "Save Status"}
          </button>
        </div>
      </div>
    </div>
  );
}
