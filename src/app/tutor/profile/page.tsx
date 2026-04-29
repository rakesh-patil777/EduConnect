"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TutorProfileEdit() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/tutor/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto glass-panel p-8">
        <h1 className="text-3xl font-bold text-primary mb-6">Edit Tutor Profile</h1>
        
        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-primary mb-2">Display Name</label>
              <input type="text" defaultValue="John Doe" className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" required />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-primary mb-2">Hourly Rate ($)</label>
              <input type="number" defaultValue="45" className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" required />
            </div>

            <div>
              <label className="block text-sm font-bold text-primary mb-2">Subjects (comma separated)</label>
              <input type="text" defaultValue="Calculus, Physics" className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" required />
            </div>

            <div>
              <label className="block text-sm font-bold text-primary mb-2">Bio</label>
              <textarea rows={4} defaultValue="Experienced tutor specializing in STEM fields." className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" required />
            </div>
          </div>
          
          <div className="flex gap-4">
             <button type="button" onClick={() => router.back()} className="px-6 py-2 rounded border border-primary/20 text-surface-tint font-bold">Cancel</button>
             <button type="submit" className="px-6 py-2 rounded btn-primary font-bold">
               {loading ? "Saving..." : "Save Profile"}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
