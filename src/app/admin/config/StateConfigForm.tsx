"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StateConfigForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([{ name: "", isRequired: true }]);

  const addItem = () => setItems([...items, { name: "", isRequired: true }]);
  const updateItem = (index: number, val: string) => {
    const arr = [...items];
    arr[index].name = val;
    setItems(arr);
  };
  const updateReq = (index: number, val: boolean) => {
    const arr = [...items];
    arr[index].isRequired = val;
    setItems(arr);
  };

  const handleConfigSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      stateName: formData.get("stateName"),
      stateCode: formData.get("stateCode"),
      templateName: formData.get("templateName"),
      frequency: formData.get("frequency"),
      items: items.filter(i => i.name.trim() !== "")
    };

    try {
      const res = await fetch("/api/admin/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to configure state");
      
      router.refresh();
      // Reset form on success (simple refresh helps, but let's blank local state)
      // For simplicity, sticking to router refresh & resetting items
      setItems([{ name: "", isRequired: true }]);
      e.currentTarget.reset();
    } catch (error) {
      console.error(error);
      alert("Failed to map state configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleConfigSubmit} className="space-y-4">
       <div>
          <label className="block text-[10px] uppercase font-black tracking-widest text-on-surface-variant mb-2">State Name</label>
          <input type="text" name="stateName" required placeholder="e.g. Maharashtra" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary text-sm font-bold focus:ring-2 focus:ring-secondary outline-none"/>
       </div>
       <div>
          <label className="block text-[10px] uppercase font-black tracking-widest text-on-surface-variant mb-2">State Code</label>
          <input type="text" name="stateCode" required placeholder="e.g. MH" maxLength={3} className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary text-sm font-bold focus:ring-2 focus:ring-secondary outline-none uppercase"/>
       </div>

       <div className="pt-4 border-t border-outline-variant/10">
          <label className="block text-[10px] uppercase font-black tracking-widest text-on-surface-variant mb-2">Default Legal Template Name</label>
          <input type="text" name="templateName" required placeholder="e.g. MahaRERA Basic Compliance" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary text-sm font-bold focus:ring-2 focus:ring-secondary outline-none"/>
       </div>

       <div>
          <label className="block text-[10px] uppercase font-black tracking-widest text-on-surface-variant mb-2">Filing Frequency</label>
          <select name="frequency" className="w-full bg-surface-container-low border-transparent rounded-lg p-3 text-primary text-sm font-bold focus:ring-2 focus:ring-secondary outline-none">
             <option value="ONCE">One-Time Registration</option>
             <option value="QUARTERLY">Quarterly Update</option>
             <option value="ANNUAL">Annual Audit</option>
          </select>
       </div>

       <div className="pt-4 border-t border-outline-variant/10">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-[10px] uppercase font-black tracking-widest text-on-surface-variant">Checklist Rules</label>
            <button type="button" onClick={addItem} className="text-[10px] bg-secondary-container text-on-secondary-container px-2 py-1 rounded font-black tracking-widest uppercase hover:opacity-90">+ Add Rule</button>
          </div>
          <div className="space-y-2">
             {items.map((item, i) => (
                <div key={i} className="flex gap-2">
                   <input type="text" placeholder={`Rule ${i+1}`} value={item.name} onChange={e => updateItem(i, e.target.value)} required className="flex-1 bg-surface-container border-transparent rounded p-2 text-primary text-xs font-bold focus:ring-1 focus:ring-secondary outline-none"/>
                   <select value={item.isRequired ? "true" : "false"} onChange={e => updateReq(i, e.target.value === "true")} className="w-24 bg-surface-container border-transparent rounded p-2 text-primary text-[10px] uppercase tracking-widest font-black focus:ring-1 focus:ring-secondary outline-none">
                      <option value="true">Req</option>
                      <option value="false">Opt</option>
                   </select>
                </div>
             ))}
          </div>
       </div>

       <div className="pt-6">
          <button type="submit" disabled={loading} className="w-full py-4 bg-primary text-white font-black tracking-widest uppercase text-xs rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
             <span className="material-symbols-outlined text-sm">rocket_launch</span>
             {loading ? "Deploying..." : "Publish State Engine"}
          </button>
       </div>
    </form>
  );
}
