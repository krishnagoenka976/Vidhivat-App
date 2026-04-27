"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AcceptInviteForm({ token }: { token: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClaim = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/invites/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to accept invite");
      }

      const data = await res.json();
      router.push(`/dashboard/buyer/projects/${data.projectId}`);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 relative z-20">
      {error && (
        <div className="bg-error-container text-on-error-container p-3 rounded-lg text-xs font-bold font-body text-center">{error}</div>
      )}
      <button 
        onClick={handleClaim} 
        disabled={loading}
        className="w-full py-4 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary font-black tracking-widest text-xs uppercase shadow-xl hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? "Registering Property..." : "Claim & Track Property"}
      </button>
      <p className="text-center text-[10px] text-on-surface-variant font-medium">By claiming, you will digitally map this flat to your profile.</p>
    </div>
  );
}
