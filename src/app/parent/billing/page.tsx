"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Lock, CheckCircle } from "lucide-react";

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/parent/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-surface-tint hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4"/> Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-primary mb-2">Manage Billing</h1>
        <p className="text-surface-tint mb-8">Update your payment methods and billing preferences.</p>

        <div className="glass-panel p-8 shadow-sm mb-8">
           <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2"><CreditCard className="w-5 h-5"/> Current Cards</h2>
           <div className="bg-surface-bright p-4 rounded-lg border border-primary/10 mb-4 flex justify-between items-center">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-8 bg-surface-low rounded flex items-center justify-center text-xs font-bold text-primary border border-primary/20">VISA</div>
                 <div>
                    <div className="font-bold text-primary font-mono text-lg">•••• •••• •••• 4242</div>
                    <div className="text-sm text-surface-tint">Expires 12/28 • Default</div>
                 </div>
               </div>
               <button className="text-red-500 font-bold text-sm hover:underline">Remove</button>
           </div>
        </div>

        <form onSubmit={handleSave} className="glass-panel p-8 shadow-sm">
           <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2"><Lock className="w-5 h-5"/> Add New Card</h2>
           
           <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-primary mb-2">Cardholder Name</label>
                <input type="text" placeholder="John Doe" required className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold text-primary mb-2">Card Number</label>
                <input type="text" placeholder="0000 0000 0000 0000" maxLength={19} required className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary font-mono tracking-widest" />
              </div>
              <div className="flex gap-4">
                 <div className="flex-1">
                   <label className="block text-sm font-bold text-primary mb-2">Expiry Date</label>
                   <input type="text" placeholder="MM/YY" required className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" />
                 </div>
                 <div className="flex-1">
                   <label className="block text-sm font-bold text-primary mb-2">CVC</label>
                   <input type="password" placeholder="•••" maxLength={3} required className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface-bright text-primary" />
                 </div>
              </div>
           </div>

           <button type="submit" className="w-full mt-8 btn-primary px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2">
               {loading ? "Verifying..." : "Save Card & Confirm"}
           </button>
           <p className="text-center text-xs text-surface-tint mt-4 flex items-center justify-center gap-1"><Lock className="w-3 h-3"/> Payments are securely processed via Stripe.</p>
        </form>

      </div>
    </div>
  );
}
