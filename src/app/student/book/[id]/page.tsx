"use client";
import { useState, useEffect } from "react";
import { tutors } from "@/lib/dummyData";
import { notFound, useRouter } from "next/navigation";
import { Calendar, Clock, CheckCircle } from "lucide-react";

export default function BookingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
      const role = localStorage.getItem("role");
      if (!role) {
        router.push("/login");
      } else {
        setIsAuthenticated(true);
      }
  }, [router]);

  const tutor = tutors.find(t => t.id === params.id);

  if (!tutor) notFound();

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) return;

    const newBooking = {
      id: Math.random().toString(36).substring(7),
      tutorName: tutor.name,
      tutorId: tutor.id,
      date,
      time,
      status: "CONFIRMED"
    };

    // Store in localStorage
    const existingBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    localStorage.setItem("bookings", JSON.stringify([...existingBookings, newBooking]));

    // Show Toast
    setToast({ message: "Booking Confirmed!", type: "success" });
    
    // Redirect after 2s
    setTimeout(() => {
      router.push("/student/dashboard");
    }, 2000);
  };

  if (!isAuthenticated) return <div className="min-h-screen bg-background flex items-center justify-center p-8"><div className="text-xl font-bold text-primary">Redirecting to Login...</div></div>;

  return (
    <div className="min-h-screen bg-background p-8 relative">
      
      {/* Toast Notification overlay */}
      {toast && (
         <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg z-50 animate-bounce">
            <CheckCircle className="w-5 h-5 text-secondary" />
            <span className="font-bold">{toast.message}</span>
         </div>
      )}

      <div className="max-w-2xl mx-auto glass-panel p-8 border border-primary/10">
        <h1 className="text-3xl font-bold text-primary mb-2">Book a Session</h1>
        <p className="text-surface-tint mb-8">Schedule a 1-hour session with {tutor.name}.</p>

        <form onSubmit={handleBooking} className="space-y-6">
          <div className="space-y-4">
             <div>
                <label className="block text-sm font-bold text-primary mb-2 flex items-center gap-2"><Calendar className="w-4 h-4"/> Select Date</label>
                <input 
                  type="date" 
                  required
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full px-4 py-3 border border-primary/20 bg-surface-bright text-primary rounded-xl"
                />
             </div>
             <div>
                <label className="block text-sm font-bold text-primary mb-2 flex items-center gap-2"><Clock className="w-4 h-4"/> Select Time (EST)</label>
                <select 
                  required
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  className="w-full px-4 py-3 border border-primary/20 bg-surface-bright text-primary rounded-xl"
                >
                  <option value="" disabled>Choose a time slot</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
             </div>
          </div>

          <div className="bg-surface-low p-4 rounded-xl flex justify-between items-center text-primary font-bold">
             <span>Total Cost:</span>
             <span className="text-2xl">${tutor.price}</span>
          </div>

          <button type="submit" disabled={!!toast} className="w-full btn-primary px-6 py-4 text-lg">
             {toast ? 'Confirming...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}
