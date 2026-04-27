"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 p-8 rounded-2xl border border-green-200 text-center py-16 shadow-lg">
        <span className="material-symbols-outlined text-green-600 text-6xl mb-4">check_circle</span>
        <h3 className="text-2xl font-bold text-green-900 mb-2 font-headline">Message Sent Successfully!</h3>
        <p className="text-green-700 font-medium">Thank you for reaching out. An administrator will review your query and contact you at {formData.email} shortly.</p>
        <button onClick={() => setStatus("idle")} className="mt-8 px-6 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all">Send Another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-lg space-y-6">
      <div>
        <label className="block text-sm font-bold text-primary mb-2">Full Name</label>
        <input 
          required
          type="text" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full bg-surface-container-low border-none rounded-lg p-4 text-primary font-medium focus:ring-2 focus:ring-secondary" 
          placeholder="Your Name" 
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-primary mb-2">Email Address</label>
        <input 
          required
          type="email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full bg-surface-container-low border-none rounded-lg p-4 text-primary font-medium focus:ring-2 focus:ring-secondary" 
          placeholder="you@company.com" 
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-primary mb-2">Message</label>
        <textarea 
          required
          rows={5} 
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full bg-surface-container-low border-none rounded-lg p-4 text-primary font-medium focus:ring-2 focus:ring-secondary" 
          placeholder="How can we help?"
        ></textarea>
      </div>
      
      {status === "error" && (
        <p className="text-red-500 text-sm font-bold">Failed to send message. Please try again later.</p>
      )}

      <button 
        type="submit" 
        disabled={status === "loading"}
        className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all text-lg disabled:opacity-50"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
