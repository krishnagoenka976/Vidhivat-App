"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProject() {
  const router = useRouter();
  const [states, setStates] = useState<{ id: string; code: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    stateId: "",
    reraId: "",
    type: "RESIDENTIAL",
    startDate: "",
    expectedEndDate: "",
  });

  useEffect(() => {
    fetch("/api/states")
      .then(res => res.json())
      .then(data => {
        setStates(data.states || []);
        if (data.states?.length > 0) {
          setFormData(prev => ({
            ...prev,
            stateId: data.states[0].id,
          }));
        }
        setLoading(false);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        router.push("/dashboard/developer");
        router.refresh();
      } else {
        alert("Failed to create project");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-on-background">Loading configurations...</div>;

  return (
    <div className="bg-surface text-on-background min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-7xl">
          <div className="text-2xl font-black text-[#041627] tracking-tighter">Vidhivat</div>
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/developer" className="text-primary hover:underline font-bold text-sm">Cancel</Link>
          </div>
        </div>
        <div className="bg-slate-200/20 h-[1px]"></div>
      </nav>

      <main className="pt-32 px-8 max-w-3xl mx-auto pb-24">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tighter text-primary font-headline">New Project Registration</h1>
          <p className="text-on-surface-variant font-body mt-2">Initialize a new project. Compliance checklist will be auto-generated based on your state &amp; city.</p>
        </div>

        {/* Auto-generation info banner */}
        <div className="mb-8 bg-secondary-container/20 border border-secondary-container/30 rounded-xl p-4 flex items-start gap-3">
          <span className="material-symbols-outlined text-secondary text-xl mt-0.5">auto_awesome</span>
          <div>
            <p className="text-sm font-bold text-primary">Smart Compliance Engine</p>
            <p className="text-xs text-on-surface-variant mt-1">
              RERA compliance checklist items will be automatically generated based on the selected <strong>State</strong> and <strong>City</strong>. 
              State-specific and city-specific regulatory requirements are pre-configured.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 space-y-6 font-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Project Name</label>
              <input required name="name" value={formData.name} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm" placeholder="e.g. Skyline Heights" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">State Jurisdiction</label>
              <select required name="stateId" value={formData.stateId} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm">
                {states.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">City</label>
              <input required name="city" value={formData.city} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm" placeholder="e.g. Mumbai, Surat, Bangalore" />
              <p className="text-[10px] text-on-surface-variant/60 mt-1">City-specific compliance items will be added if available.</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">RERA Registration ID</label>
              <input name="reraId" value={formData.reraId} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm" placeholder="Leave blank if pending" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Project Type</label>
              <select required name="type" value={formData.type} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm">
                <option value="RESIDENTIAL">Residential</option>
                <option value="COMMERCIAL">Commercial</option>
                <option value="MIXED_USE">Mixed Use</option>
                <option value="PLOTTED">Plotted Development</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Start Date</label>
              <input required type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Expected End Date</label>
              <input required type="date" name="expectedEndDate" value={formData.expectedEndDate} onChange={handleChange} className="w-full p-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm" />
            </div>
          </div>

          <div className="pt-6 border-t border-outline-variant/10">
            <button disabled={saving} type="submit" className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold font-headline shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50">
              {saving ? "Generating Compliance Framework..." : "Register Project & Auto-Generate Compliance"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
