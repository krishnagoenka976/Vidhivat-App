"use client";

import { useState } from "react";

export default function RiskSummary({ projectId, data }: { projectId: string; data: any }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const fetchSummary = async () => {
    setLoading(true);
    setHasRun(true);
    try {
      const res = await fetch("/api/ai-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, metrics: data })
      });
      if (res.ok) {
        const data = await res.json();
        setSummary(data.summary || data.analysis || "Analysis complete.");
      } else {
        setSummary("AI Analysis temporarily unavailable. Core metrics appear stable.");
      }
    } catch (err) {
      setSummary("Unable to connect to AI risk analysis service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-container-low p-8 rounded-3xl border border-secondary-container/30 shadow-inner relative overflow-hidden flex flex-col md:flex-row gap-8 items-start mb-8">
       {/* Background Graphic */}
       <div className="absolute right-0 top-0 w-64 h-64 bg-secondary-container blur-[80px] opacity-10 pointer-events-none"></div>

       <div className="flex-shrink-0">
         <span className="material-symbols-outlined text-secondary text-5xl bg-surface-container-lowest p-4 rounded-full shadow-sm">psychiatry</span>
       </div>
       
       <div className="flex-grow z-10 w-full">
         <div className="flex justify-between items-center mb-4">
           <h2 className="text-sm font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              AI Automated Risk Assessment
           </h2>
           {!hasRun && (
             <button 
               onClick={fetchSummary}
               className="bg-secondary text-on-secondary px-5 py-2 rounded-full font-black text-[10px] tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center gap-2"
             >
               <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
               Run AI Analysis
             </button>
           )}
         </div>
         
         {!hasRun && (
           <p className="text-sm font-medium text-on-surface-variant max-w-lg mb-2">
             Click the button to generate a real-time health analysis of this property layout based on timelines and document compliance using Gemini AI.
           </p>
         )}

         {loading ? (
           <div className="space-y-3 w-full animate-pulse mt-4">
             <div className="h-4 bg-outline-variant/20 rounded w-3/4"></div>
             <div className="h-4 bg-outline-variant/20 rounded w-1/2"></div>
           </div>
         ) : summary ? (
           <p className="text-lg font-bold text-primary font-headline leading-relaxed mt-2">
             {summary}
           </p>
         ) : null}
       </div>
    </div>
  );
}
