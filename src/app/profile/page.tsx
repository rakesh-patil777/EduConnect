"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User, Settings, CreditCard, Shield } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const activeUser = localStorage.getItem("user");
    if (!activeUser) {
      router.push("/login");
      return;
    }
    setUser(activeUser);
    setRole(localStorage.getItem("role") || "student");
  }, [router]);

  if (!user) return <div className="p-8 text-primary">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 border border-primary/10">
        
        <h1 className="text-3xl font-bold text-primary mb-8">My Profile</h1>
        
        <div className="flex flex-col md:flex-row gap-12 items-start">
           <div className="flex flex-col items-center gap-4 shrink-0">
             <div className="w-32 h-32 rounded-full bg-primary flex items-center justify-center font-bold text-white text-5xl shadow-lg border-4 border-surface-bright">
               {user.charAt(0).toUpperCase()}
             </div>
             <div className="text-center">
                <div className="text-2xl font-bold text-primary">{user}</div>
                <div className="text-sm font-medium text-surface-tint uppercase tracking-widest mt-1 bg-surface-low px-3 py-1 rounded-full">
                  {role} Account
                </div>
             </div>
           </div>

           <div className="flex-1 w-full space-y-6">
              <div className="bg-surface-bright p-6 rounded-xl border border-primary/10 shadow-sm flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary"><User className="w-5 h-5"/></div>
                 <div>
                    <div className="text-sm text-surface-tint font-bold">Personal Details</div>
                    <div className="text-primary">Name: {user}</div>
                    <div className="text-primary text-sm opacity-80">Connected since April 2026</div>
                 </div>
              </div>

              <div className="bg-surface-bright p-6 rounded-xl border border-primary/10 shadow-sm flex items-center gap-4 cursor-pointer hover:border-primary/30 transition-colors">
                 <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary"><Settings className="w-5 h-5"/></div>
                 <div>
                    <div className="text-sm font-bold text-primary">Account Settings</div>
                    <div className="text-surface-tint text-sm">Change password, update notifications</div>
                 </div>
              </div>

              <div className="bg-surface-bright p-6 rounded-xl border border-primary/10 shadow-sm flex items-center gap-4 cursor-pointer hover:border-primary/30 transition-colors">
                 <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary"><CreditCard className="w-5 h-5"/></div>
                 <div>
                    <div className="text-sm font-bold text-primary">Billing & Payments</div>
                    <div className="text-surface-tint text-sm">Manage payment methods, view receipts</div>
                 </div>
              </div>

              <div className="bg-surface-bright p-6 rounded-xl border border-primary/10 shadow-sm flex items-center gap-4 cursor-pointer hover:border-primary/30 transition-colors">
                 <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary"><Shield className="w-5 h-5"/></div>
                 <div>
                    <div className="text-sm font-bold text-primary">Privacy & Security</div>
                    <div className="text-surface-tint text-sm">Two-factor authentication, privacy controls</div>
                 </div>
              </div>
              
              <button 
                onClick={() => router.push(`/${role}/dashboard`)}
                className="mt-4 btn-primary px-6 py-3 w-full"
              >
                Return to Dashboard
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}
