"use client";

import { useState } from "react";
import { tutors } from "@/lib/dummyData";
import { Search, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SearchPage() {
  const [filter, setFilter] = useState("");
  const router = useRouter();

  const filteredTutors = tutors.filter(t => 
    filter === "" || t.subjects.some(s => s.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-8">Find Your Perfect Tutor</h1>
        
        <div className="glass-panel p-4 mb-8 flex items-center gap-4">
          <Search className="text-surface-tint w-5 h-5 ml-2" />
          <input 
            type="text" 
            placeholder="Search by subject (e.g., Math, Physics)..." 
            className="w-full bg-transparent border-none outline-none text-primary placeholder-surface-tint"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <div key={tutor.id} className="glass-panel p-6 relative group border border-primary/10 hover:border-primary/30 transition-colors">
              <div className="flex gap-4">
                 <div className="w-16 h-16 rounded-full bg-surface-high flex items-center justify-center font-bold text-primary text-xl">
                    {tutor.image}
                 </div>
                 <div>
                    <h3 className="text-xl font-bold text-primary">{tutor.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-surface-tint">
                       <Star className="w-4 h-4 text-secondary fill-secondary" /> {tutor.rating} ({tutor.reviews} reviews)
                    </div>
                 </div>
              </div>
              <p className="mt-4 text-surface-tint/80 line-clamp-2">{tutor.bio}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {tutor.subjects.map(sub => (
                  <span key={sub} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded font-medium">{sub}</span>
                ))}
              </div>
              <div className="mt-6 flex justify-between items-center border-t border-primary/10 pt-4">
                <span className="font-bold text-primary text-xl">${tutor.price}<span className="text-sm font-normal text-surface-tint">/hr</span></span>
                <button 
                  onClick={() => router.push(`/tutor/${tutor.id}`)} 
                  className="btn-primary px-4 py-2 text-sm"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
          {filteredTutors.length === 0 && (
            <div className="col-span-full py-12 text-center text-surface-tint">
               No tutors matched your subject search. Try "Math" or "Physics".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
