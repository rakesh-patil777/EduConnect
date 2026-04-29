"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function TutorSchedule() {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  const toggleDay = () => {};

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      router.push("/tutor/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-3xl mx-auto glass-panel p-8">
        <h1 className="text-3xl font-bold text-primary mb-2">Manage Schedule</h1>
        <p className="text-surface-tint mb-8">Set your weekly recurring availability for students to book.</p>

        <div className="space-y-4 mb-8">
           {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
             <div key={day} className="flex flex-col md:flex-row items-center justify-between p-4 bg-surface-bright rounded-lg border border-primary/10">
                <div className="font-bold text-primary w-32">{day}</div>
                <div className="flex items-center gap-4 w-full justify-between mt-2 md:mt-0">
                  <div className="flex items-center gap-2">
                    <input type="time" defaultValue="09:00" className="px-3 py-1 border border-primary/20 rounded bg-white text-primary" />
                    <span className="text-surface-tint">to</span>
                    <input type="time" defaultValue="17:00" className="px-3 py-1 border border-primary/20 rounded bg-white text-primary" />
                  </div>
                  <label className="flex items-center gap-2 text-sm text-surface-tint cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-primary border-primary/20" /> Available
                  </label>
                </div>
             </div>
           ))}
        </div>

        <div className="flex items-center gap-4">
           <button onClick={handleSave} className="btn-primary px-8 py-3 rounded-lg font-bold flex items-center justify-center gap-2">
              {saved ? <><CheckCircle className="w-5 h-5"/> Saved</> : "Save Availability"}
           </button>
           <button onClick={() => router.back()} className="px-6 py-2 text-surface-tint font-bold">Cancel</button>
        </div>
      </div>
    </div>
  );
}
