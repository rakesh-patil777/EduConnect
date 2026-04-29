"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Video, Clock, MessageSquare, ExternalLink, Activity } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const studyData = [
  { day: 'Mon', hours: 1.5 },
  { day: 'Tue', hours: 2.0 },
  { day: 'Wed', hours: 0.5 },
  { day: 'Thu', hours: 3.0 },
  { day: 'Fri', hours: 1.0 },
  { day: 'Sat', hours: 4.0 },
  { day: 'Sun', hours: 2.5 },
];

export default function StudentDashboard() {
  const [role, setRole] = useState<string | null>(null);
  const [user, setUser] = useState<string | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [expandedBooking, setExpandedBooking] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const activeRole = localStorage.getItem("role");
    if (activeRole !== "student") {
      router.push("/login");
      return;
    }
    setRole(activeRole);
    setUser(localStorage.getItem("user") || "Student");
    setBookings(JSON.parse(localStorage.getItem("bookings") || "[]"));
  }, [router]);

  if (!role) return <div className="p-8 text-primary">Loading...</div>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl font-bold text-primary">Student Dashboard</h1>
          <p className="text-surface-tint mt-2">Welcome back, <span className="font-bold text-primary">{user}</span>!</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-panel p-6 shadow-sm border border-primary/10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-primary">My Upcoming Sessions</h2>
              <Link href="/student/search" className="btn-outline px-4 py-2 text-sm">Find a Tutor</Link>
            </div>
            
            {bookings.length === 0 ? (
              <div className="text-center py-12 bg-surface-low rounded-xl text-surface-tint">
                 No upcoming sessions. Time to book a tutor!
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.reverse().map((booking, idx) => (
                  <div key={idx} className="border border-primary/10 rounded-xl bg-surface-bright overflow-hidden shadow-sm transition-all">
                    <div 
                      className="flex justify-between items-center p-4 cursor-pointer hover:bg-primary/5"
                      onClick={() => setExpandedBooking(expandedBooking === idx ? null : idx)}
                    >
                       <div>
                         <h3 className="font-bold text-primary">{booking.tutorName}</h3>
                         <div className="text-sm text-surface-tint flex items-center gap-1 mt-1">
                           <Clock className="w-3 h-3"/> {booking.date} at {booking.time}
                         </div>
                       </div>
                       <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded">{booking.status || "CONFIRMED"}</span>
                    </div>

                    {expandedBooking === idx && (
                       <div className="bg-surface-low p-4 border-t border-primary/10 animate-in slide-in-from-top-4 fade-in duration-200">
                          <div className="flex gap-4">
                             <div className="flex-1 space-y-4">
                                <div>
                                   <div className="text-sm font-bold text-surface-tint uppercase">Meeting Link</div>
                                   <Link href="#" className="flex items-center gap-1 text-primary hover:underline font-bold mt-1">
                                      <Video className="w-4 h-4"/> Join Virtual Classroom <ExternalLink className="w-3 h-3"/>
                                   </Link>
                                </div>
                                <div>
                                   <div className="text-sm font-bold text-surface-tint uppercase">Preparation Notes</div>
                                   <p className="text-sm text-primary mt-1">Please bring your textbook and review Chapter 4 prior to the session.</p>
                                </div>
                             </div>
                             <div className="flex flex-col gap-2">
                                <Link href="/student/messages" className="btn-primary text-sm px-4 py-2 flex items-center gap-2 justify-center"><MessageSquare className="w-4 h-4"/> Message</Link>
                                <Link href={`/student/book/${booking.tutorId}`} className="btn-outline text-sm px-4 py-2 flex items-center justify-center opacity-70">Reschedule</Link>
                             </div>
                          </div>
                       </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="space-y-6">
            <div className="glass-panel p-6 shadow-sm border border-primary/10">
              <h2 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2"><Activity className="w-5 h-5"/> Study Focus (Weekly)</h2>
              <div className="h-48 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={studyData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                     <defs>
                       <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#3cd7ff" stopOpacity={0.4}/>
                         <stop offset="95%" stopColor="#3cd7ff" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                     <XAxis dataKey="day" stroke="currentColor" className="text-surface-tint opacity-70" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: 'currentColor' }} />
                     <YAxis stroke="currentColor" className="text-surface-tint opacity-70" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: 'currentColor' }} />
                     <Tooltip 
                        contentStyle={{ backgroundColor: 'rgb(20, 40, 60)', borderColor: 'rgba(60, 215, 255, 0.3)', color: '#fff', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                        itemStyle={{ color: '#3cd7ff', fontWeight: 'bold' }}
                     />
                     <Area type="monotone" dataKey="hours" name="Hours" stroke="#3cd7ff" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
                   </AreaChart>
                 </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-panel p-6 shadow-sm border border-primary/10">
              <h2 className="text-xl font-semibold text-primary mb-4">Messages</h2>
              <p className="text-surface-tint/70 text-sm">Your inbox is empty.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
