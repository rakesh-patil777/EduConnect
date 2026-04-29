"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Calendar, DollarSign, Clock, Users, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const earningsData = [
  { week: 'Week 1', earnings: 320, sessions: 8 },
  { week: 'Week 2', earnings: 450, sessions: 11 },
  { week: 'Week 3', earnings: 280, sessions: 7 },
  { week: 'Week 4', earnings: 510, sessions: 13 },
];

export default function TutorDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem('role');
    const activeUser = localStorage.getItem('user');
    if (role !== 'tutor') {
      router.push('/login');
    } else {
      setUser(activeUser || 'Tutor');
    }
  }, [router]);

  if (!user) return <div className="p-8 text-primary">Loading...</div>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Tutor Dashboard</h1>
        <p className="text-surface-tint mb-8 text-lg">Welcome back, <span className="font-bold text-primary">{user}</span>!</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 col-span-2 shadow-sm border border-primary/10">
            <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2"><Calendar className="w-5 h-5"/> Incoming Bookings</h2>
            <div className="space-y-4">
              <div className="bg-surface-bright p-4 rounded-lg flex items-center justify-between border border-primary/5">
                 <div>
                    <div className="font-bold text-primary">Alice Smith <span className="text-sm font-normal text-surface-tint">is requesting Calculus prep.</span></div>
                    <div className="text-sm text-surface-tint flex items-center gap-1 mt-1"><Clock className="w-4 h-4"/> Tomorrow at 4:00 PM</div>
                 </div>
                 <div className="flex gap-2">
                    <button className="btn-primary px-4 py-2 text-sm bg-green-600 hover:bg-green-700">Accept</button>
                    <button className="btn-outline px-4 py-2 text-sm">Decline</button>
                 </div>
              </div>
              <div className="bg-surface-bright p-4 rounded-lg flex items-center justify-between border border-primary/5 opacity-70">
                 <div>
                    <div className="font-bold text-primary">Mark Johnson <span className="text-sm font-normal text-surface-tint">booked AP Physics.</span></div>
                    <div className="text-sm text-surface-tint flex items-center gap-1 mt-1"><Clock className="w-4 h-4"/> Saturday at 10:00 AM</div>
                 </div>
                 <span className="px-3 py-1 bg-green-100 text-green-800 rounded font-bold text-xs uppercase">Confirmed</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-panel p-6 shadow-sm border border-primary/10 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-surface-low rounded-full flex items-center justify-center text-primary mb-4"><DollarSign className="w-6 h-6"/></div>
              <h2 className="text-lg font-bold text-surface-tint">Earnings</h2>
              <p className="text-4xl font-bold text-primary my-2">$1,240</p>
              <p className="text-sm text-surface-tint">Lifetime earnings</p>
            </div>

            <div className="glass-panel p-6 shadow-sm border border-primary/10">
              <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2"><Users className="w-5 h-5"/> Quick Actions</h2>
              <div className="space-y-3 flex flex-col">
                <Link href="/tutor/profile" className="w-full text-center py-2 px-4 bg-surface-bright border border-primary/20 rounded-md text-primary font-medium hover:bg-surface-low transition-colors">
                  Edit Profile
                </Link>
                <Link href="/tutor/schedule" className="w-full text-center py-2 px-4 shadow-sm border border-primary text-primary font-medium rounded-md hover:bg-surface-low transition-colors">
                  Manage Schedule
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Section */}
        <div className="mt-6 glass-panel p-6 shadow-sm border border-primary/10">
           <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2"><Activity className="w-5 h-5"/> Monthly Earnings & Sessions</h2>
           <div className="h-72 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={earningsData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} vertical={false} />
                 <XAxis dataKey="week" stroke="currentColor" className="text-surface-tint opacity-70" tick={{ fill: 'currentColor', fontSize: 12 }} tickLine={false} axisLine={false} />
                 <YAxis yAxisId="left" stroke="currentColor" className="text-surface-tint opacity-70" tick={{ fill: 'currentColor', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                 <YAxis yAxisId="right" orientation="right" stroke="currentColor" className="text-surface-tint opacity-70" tick={{ fill: 'currentColor', fontSize: 12 }} tickLine={false} axisLine={false} />
                 <Tooltip 
                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                    contentStyle={{ backgroundColor: 'rgb(20, 40, 60)', borderColor: 'rgba(34, 197, 94, 0.3)', color: '#fff', borderRadius: '12px' }}
                 />
                 <Bar yAxisId="left" dataKey="earnings" name="Earnings ($)" fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={50} />
                 <Bar yAxisId="right" dataKey="sessions" name="Sessions" fill="#3cd7ff" radius={[4, 4, 0, 0]} maxBarSize={50} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
}
