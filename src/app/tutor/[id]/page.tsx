"use client";
import { tutors } from "@/lib/dummyData";
import { notFound, useRouter } from "next/navigation";
import { Star, CheckCircle } from "lucide-react";
import { useEffect } from "react";

export default function TutorProfile({ params }: { params: { id: string } }) {
  const tutor = tutors.find(t => t.id === params.id);
  const router = useRouter();
  
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role) {
      router.push("/login");
    }
  }, [router]);

  if (!tutor) notFound();

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 border border-primary/10">
        
        <div className="flex flex-col md:flex-row gap-8 items-start border-b border-primary/10 pb-8">
           <div className="w-32 h-32 rounded-full bg-surface-high flex items-center justify-center font-bold text-primary text-4xl shadow-sm shrink-0">
             {tutor.image}
           </div>
           <div className="flex-1">
              <h1 className="text-4xl font-bold text-primary mb-2 flex items-center gap-3">
                {tutor.name} <CheckCircle className="text-secondary w-6 h-6" />
              </h1>
              <div className="flex items-center gap-2 text-lg text-surface-tint mb-4">
                <Star className="w-5 h-5 text-secondary fill-secondary" /> 
                <span className="font-bold text-primary">{tutor.rating}</span> 
                ({tutor.reviews} verified reviews)
              </div>
              <div className="flex flex-wrap gap-2">
                {tutor.subjects.map(sub => (
                  <span key={sub} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded font-medium">{sub}</span>
                ))}
              </div>
           </div>
           <div className="text-center md:text-right w-full md:w-auto bg-surface-bright p-6 rounded-xl border border-primary/10 shadow-sm">
              <div className="text-sm text-surface-tint mb-1">Session Rate</div>
              <div className="text-4xl font-bold text-primary">${tutor.price}<span className="text-lg font-normal text-surface-tint">/hr</span></div>
              <button 
                onClick={() => router.push(`/student/book/${tutor.id}`)}
                className="mt-6 w-full btn-primary px-6 py-3"
              >
                Book Tutor
              </button>
           </div>
        </div>

        <div className="pt-8">
          <h2 className="text-2xl font-bold text-primary mb-4">About Me</h2>
          <p className="text-surface-tint/90 text-lg leading-relaxed">
            {tutor.bio}
          </p>
        </div>

      </div>
    </div>
  );
}
