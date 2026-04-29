"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Settings, User, CreditCard, Clock, LineChart } from "lucide-react";

export default function ParentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const activeUser = localStorage.getItem("user");
    if (role !== "parent") {
      router.push("/login");
    } else {
      setUser(activeUser || "Parent");
    }
  }, [router]);

  if (!user) return <div className="p-8 text-primary font-bold">Loading Parent Dashboard...</div>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Parent Dashboard</h1>
        <p className="text-surface-tint mb-8 text-lg">Welcome back, <span className="font-bold text-primary">{user}</span>!</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 shadow-sm border border-primary/10 col-span-1 md:col-span-2">
            <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2"><User className="w-5 h-5"/> Linked Students</h2>
            <div className="space-y-4">
               <div className="bg-surface-bright p-4 rounded-lg flex items-center justify-between border border-primary/10">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center font-bold">M</div>
                     <div>
                       <div className="font-bold text-primary">Michael <span className="text-sm font-normal text-surface-tint"> (10th Grade)</span></div>
                       <div className="text-sm text-surface-tint">Next Session: Calculus w/ Dr. Sarah Jenkins</div>
                     </div>
                  </div>
                  <Link href="/parent/progress" className="btn-outline px-4 py-2 text-sm hidden md:block">View Progress</Link>
               </div>
               <div className="bg-surface-bright p-4 rounded-lg flex items-center justify-between border border-primary/10 opacity-70">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">A</div>
                     <div>
                       <div className="font-bold text-primary">Anna <span className="text-sm font-normal text-surface-tint"> (8th Grade)</span></div>
                       <div className="text-sm text-surface-tint">No upcoming sessions.</div>
                     </div>
                  </div>
                  <Link href="/student/search" className="btn-outline px-4 py-2 text-sm hidden md:block text-center flex items-center justify-center">Find a Tutor</Link>
               </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="glass-panel p-6 shadow-sm border border-primary/10">
              <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5"/> Payment Methods</h2>
              <div className="bg-surface-bright p-4 rounded-lg border border-primary/10 mb-4 flex justify-between items-center">
                 <div>
                    <div className="font-bold text-primary font-mono">•••• •••• •••• 4242</div>
                    <div className="text-sm text-surface-tint">Expires 12/28</div>
                 </div>
                 <div className="w-10 h-6 bg-surface-low rounded flex items-center justify-center text-xs font-bold text-primary">VISA</div>
              </div>
              <Link href="/parent/billing" className="btn-primary w-full py-2 px-4 shadow-sm font-bold rounded-lg text-sm block text-center">Manage Billing & Add Card</Link>
            </div>

            <div className="glass-panel p-6 shadow-sm border border-primary/10">
              <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2"><LineChart className="w-5 h-5"/> Overview</h2>
              <div className="flex justify-between items-center py-2 border-b border-primary/10">
                 <span className="text-surface-tint text-sm">Total Sessions (Month)</span>
                 <span className="font-bold text-primary">6</span>
              </div>
              <div className="flex justify-between items-center py-2">
                 <span className="text-surface-tint text-sm">Amount Billed</span>
                 <span className="font-bold text-primary">$270.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
