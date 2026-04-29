"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft, Brain, TrendingUp, CheckCircle, Clock } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const progressData = [
  { month: 'Jan', grade: 75 },
  { month: 'Feb', grade: 78 },
  { month: 'Mar', grade: 82 },
  { month: 'Apr', grade: 85 },
  { month: 'May', grade: 89 },
  { month: 'Jun', grade: 92 },
];

export default function ProgressPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-surface-tint hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4"/> Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-primary mb-2">Student Progress: Michael</h1>
        <p className="text-surface-tint mb-8">10th Grade • Goal: AP Calculus Readiness</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div className="glass-panel p-6 shadow-sm text-center flex flex-col items-center">
               <div className="w-12 h-12 bg-surface-low rounded-full flex items-center justify-center text-primary mb-2"><Brain className="w-6 h-6"/></div>
               <div className="text-2xl font-bold text-primary">A-</div>
               <div className="text-sm text-surface-tint">Current Math Grade</div>
           </div>
           <div className="glass-panel p-6 shadow-sm text-center flex flex-col items-center">
               <div className="w-12 h-12 bg-surface-low rounded-full flex items-center justify-center text-primary mb-2"><TrendingUp className="w-6 h-6"/></div>
               <div className="text-2xl font-bold text-primary">+12%</div>
               <div className="text-sm text-surface-tint">Performance Increase</div>
           </div>
           <div className="glass-panel p-6 shadow-sm text-center flex flex-col items-center">
               <div className="w-12 h-12 bg-surface-low rounded-full flex items-center justify-center text-primary mb-2"><Clock className="w-6 h-6"/></div>
               <div className="text-2xl font-bold text-primary">14 hrs</div>
               <div className="text-sm text-surface-tint">Tutored This Month</div>
           </div>
        </div>

        {/* Analytics Chart */}
        <div className="glass-panel p-6 shadow-sm mb-8 border border-primary/10">
           <h2 className="text-xl font-bold text-primary mb-6">Performance Trend (AP Calculus)</h2>
           <div className="h-72 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={progressData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} vertical={false} />
                 <XAxis dataKey="month" stroke="currentColor" className="text-surface-tint opacity-70" tick={{ fill: 'currentColor', fontSize: 12 }} tickLine={false} axisLine={false} />
                 <YAxis stroke="currentColor" className="text-surface-tint opacity-70" tick={{ fill: 'currentColor', fontSize: 12 }} tickLine={false} axisLine={false} domain={['dataMin - 5', 100]} />
                 <Tooltip 
                    contentStyle={{ backgroundColor: 'rgb(20, 40, 60)', borderColor: 'rgba(34, 197, 94, 0.3)', color: '#fff', borderRadius: '12px', backdropFilter: 'blur(10px)' }} 
                    itemStyle={{ color: '#22c55e', fontWeight: 'bold' }}
                 />
                 <Line type="monotone" dataKey="grade" name="Grade (%)" stroke="#22c55e" strokeWidth={4} activeDot={{ r: 8, fill: '#fff', stroke: '#22c55e', strokeWidth: 2 }} dot={{ r: 4, strokeWidth: 2, fill: '#001429' }} />
               </LineChart>
             </ResponsiveContainer>
           </div>
        </div>

        <div className="glass-panel p-6 shadow-sm">
          <h2 className="text-xl font-bold text-primary mb-6">Recent Tutor Feedback</h2>
          <div className="space-y-6">
             
             <div className="border-l-4 border-primary pl-4 py-1">
                <div className="flex items-center gap-2 mb-1">
                   <div className="font-bold text-primary">Dr. Sarah Jenkins</div>
                   <div className="text-sm text-surface-tint">• April 12th</div>
                </div>
                <p className="text-surface-tint">Michael is showing fantastic improvement in understanding Derivations. We spent 45 minutes walking through chain rules and he solved the last 3 practice questions entirely unassisted. Very proud of his progress.</p>
             </div>

             <div className="border-l-4 border-primary/40 pl-4 py-1">
                <div className="flex items-center gap-2 mb-1">
                   <div className="font-bold text-primary">Dr. Sarah Jenkins</div>
                   <div className="text-sm text-surface-tint">• April 5th</div>
                </div>
                <p className="text-surface-tint">Focused heavily on limits today. Michael struggled initially with the conceptual shift from algebra, but by the end of the session, he was successfully graphing asymptotes. We will review this again next week.</p>
             </div>

          </div>
        </div>

      </div>
    </div>
  );
}
