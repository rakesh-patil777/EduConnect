"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Book, GraduationCap, Star, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { tutors } from "@/lib/dummyData";

const SceneWrapper = dynamic(() => import("@/components/SceneWrapper"), { ssr: false });

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const router = useRouter();
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Dynamic import to prevent SSR issues with animejs DOM manipulation
    import('animejs').then(({ splitText, animate, stagger, createTimeline }) => {
       if (!textRef.current) return;
       
       // Setup Anime.js v4 splitText exactly as documented
       const { words, chars } = splitText(textRef.current, {
           words: { wrap: 'clip' },
           chars: true
       });

       // Initial entrance animation
       createTimeline({ defaults: { ease: 'outBack(2)', duration: 800 } })
         .add(chars, { y: ['100%', '0%'], opacity: [0, 1], stagger: stagger(20, { from: 'center' }) })
         .init();

       // Cursor animation / Hover Interaction as requested
       let tlObj: any = null;

       const handleMouseEnter = () => {
         if (tlObj) tlObj.pause();
         tlObj = createTimeline({ loop: true, direction: 'alternate', defaults: { ease: 'inOut(3)', duration: 650 } });
         tlObj.add(words, {
           y: ($el: any) => (+$el.dataset.line || 0) % 2 ? '100%' : '-100%',
           stagger: 125
         })
         .add(chars, {
           y: ($el: any) => (+$el.dataset.line || 0) % 2 ? '100%' : '-100%',
           stagger: 10,
           from: 'random'
         }, 0)
         .init();
       };

       const handleMouseLeave = () => {
          if (tlObj) tlObj.pause();
          animate(words, { y: '0%', duration: 400, ease: 'outQuad' });
          animate(chars, { y: '0%', duration: 400, ease: 'outQuad' });
       };

       textRef.current.addEventListener('mouseenter', handleMouseEnter);
       textRef.current.addEventListener('mouseleave', handleMouseLeave);
       
       return () => {
         if (textRef.current) {
            textRef.current.removeEventListener('mouseenter', handleMouseEnter);
            textRef.current.removeEventListener('mouseleave', handleMouseLeave);
         }
       };
    }).catch(err => console.error("Anime.js load error:", err));
  }, []);

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <main className="relative min-h-screen bg-background overflow-hidden selection:bg-tertiary selection:text-background">
      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <SceneWrapper />
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col items-center">
        
        {/* Removed redundant header in favor of Global Navbar */}

        {/* Hero Section */}
        <section className="relative w-full max-w-5xl mx-auto px-6 pt-32 pb-40 flex flex-col items-center text-center">
          <motion.div style={{ y, opacity }} className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-tertiary-container/10 rounded-full blur-[120px] pointer-events-none" />
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">The Digital Observatory</span>
          </motion.div>

          <h1 
            ref={textRef}
            className="text-5xl md:text-7xl font-bold text-primary leading-tight mb-6 max-w-4xl cursor-default"
          >
            Unlock Your Potential with <span className="text-[#D4AF37] drop-shadow-md">Top-Tier Tutors</span>
          </h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl text-surface-tint max-w-2xl mb-12"
          >
            Personalized learning from expert educators in a beautiful, immersive environment. Elevating K-12 and College education.
          </motion.p>

          {/* Search Bar - Glassmorphism */}
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="w-full max-w-3xl glass-panel p-2 flex flex-col md:flex-row gap-2 rounded-2xl md:rounded-full relative group"
          >
            <div className="flex-1 flex items-center px-4 py-3 border-r border-primary/20">
              <Search className="w-5 h-5 text-surface-tint mr-3" />
              <input type="text" placeholder="What subject do you need help with?" className="search-input" />
            </div>
            <div className="flex-1 flex items-center px-4 py-3">
              <select defaultValue="" className="search-input appearance-none bg-transparent cursor-pointer text-primary">
                <option value="" disabled className="text-surface-tint">Grade Level</option>
                <option value="k5" className="text-surface-tint">K-5 Elementary</option>
                <option value="68" className="text-surface-tint">6-8 Middle School</option>
                <option value="912" className="text-surface-tint">9-12 High School</option>
                <option value="college" className="text-surface-tint">College</option>
              </select>
            </div>
            <button onClick={() => router.push('/student/search')} className="btn-primary w-full md:w-auto px-8 py-3 rounded-xl md:rounded-full flex items-center justify-center gap-2 text-white font-bold whitespace-nowrap">
              Find a Tutor <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-surface-tint/80"
          >
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-tertiary" /> Verified Tutors</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-tertiary" /> 10,000+ Sessions Completed</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-tertiary" /> Parent Approved</div>
          </motion.div>
        </section>

        {/* How It Works Layer */}
        <section id="how-it-works" className="w-full bg-surface-bright/80 backdrop-blur-2xl py-32 border-t border-primary/10 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">How It Works</h2>
              <p className="text-surface-tint text-lg">Your journey to academic excellence in 3 simple steps.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-[25%] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-tertiary/30 to-transparent"></div>
              
              <motion.div whileHover={{ y: -10 }} className="glass-card p-10 flex flex-col items-center text-center relative mt-12 md:mt-0 shadow-sm border border-primary/10">
                <div className="w-20 h-20 rounded-2xl bg-surface-bright shadow-sm flex items-center justify-center mb-8 border border-primary/20 text-tertiary">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-primary">1. Search</h3>
                <p className="text-surface-tint/80">Find the perfect tutor based on subject, grade level, and specific needs.</p>
              </motion.div>

              <motion.div whileHover={{ y: -10 }} className="glass-card p-10 flex flex-col items-center text-center relative mt-12 md:mt-16 shadow-sm border border-primary/10">
                <div className="w-20 h-20 rounded-2xl bg-surface-bright shadow-sm flex items-center justify-center mb-8 border border-primary/20 text-secondary">
                  <Book className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-primary">2. Book</h3>
                <p className="text-surface-tint/80">Schedule a 1:1 session instantly. We handle the calendar and reminders.</p>
              </motion.div>

              <motion.div whileHover={{ y: -10 }} className="glass-card p-10 flex flex-col items-center text-center relative mt-12 md:mt-0 shadow-sm border border-primary/10">
                <div className="w-20 h-20 rounded-2xl bg-surface-bright shadow-sm flex items-center justify-center mb-8 border border-primary/20 text-primary">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-primary">3. Learn</h3>
                <p className="text-surface-tint/80">Join our immersive video room, share materials, and track your progress.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Tutors */}
        <section id="tutors" className="w-full max-w-7xl mx-auto px-6 py-32">
          <div className="flex justify-between items-end mb-16">
             <div>
               <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">Top-Tier Tutors</h2>
               <p className="text-surface-tint text-lg max-w-2xl">Learn from highly vetted experts across the globe.</p>
             </div>
             <button onClick={() => router.push('/student/search')} className="hidden md:flex btn-outline items-center gap-2 tracking-wide font-semibold text-sm">View All Tutors <ArrowRight className="w-4 h-4" /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutors.slice(0, 3).map((tutor) => (
              <motion.div key={tutor.id} whileHover={{ y: -8, scale: 1.02 }} className="glass-panel p-6 overflow-hidden relative group">
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-[50px] -mr-16 -mt-16 transition-all group-hover:bg-secondary/20"></div>
                
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-surface-bright border border-primary/20 overflow-hidden relative shadow-sm flex-shrink-0">
                    <div className="w-full h-full flex items-center justify-center text-primary text-xl font-bold">{tutor.image}</div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">{tutor.name}</h3>
                    <div className="flex items-center gap-1 text-sm mb-1 mt-1">
                      <Star className="w-3 h-3 text-secondary fill-secondary" />
                      <span className="font-bold text-primary">{tutor.rating}</span>
                      <span className="text-surface-tint/60">({tutor.reviews} reviews)</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                       {tutor.subjects.slice(0,2).map(sub => (
                         <span key={sub} className="px-2 py-1 rounded bg-surface-high text-xs font-bold text-primary">{sub}</span>
                       ))}
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-surface-tint/80 mb-6 leading-relaxed line-clamp-3">
                  {tutor.bio}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-primary/10">
                  <div className="text-xl font-manrope font-bold text-primary">${tutor.price}<span className="text-sm text-surface-tint font-normal">/hr</span></div>
                  <button onClick={() => handleNavigation(`/tutor/${tutor.id}`)} className="btn-primary px-4 py-2 text-sm">Book Session</button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full bg-surface-bright py-16 border-t border-primary/10 relative z-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-manrope font-bold text-primary mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center"><span className="text-primary text-xs font-black">E</span></div>
                EduConnect
              </div>
              <p className="text-surface-tint/70 max-w-sm">The digital observatory for personalized tutoring and academic success.</p>
            </div>
            <div>
               <h4 className="font-bold text-primary mb-4">Platform</h4>
               <ul className="space-y-2 text-sm text-surface-tint/70">
                 <li><Link href="/student/search" className="hover:text-primary transition-colors text-left bg-transparent">Find a Tutor</Link></li>
                 <li><span className="hover:text-primary transition-colors text-left bg-transparent cursor-pointer">Pricing</span></li>
                 <li><span className="hover:text-primary transition-colors text-left bg-transparent cursor-pointer">Become a Tutor</span></li>
               </ul>
            </div>
            <div>
               <h4 className="font-bold text-primary mb-4">Support</h4>
               <ul className="space-y-2 text-sm text-surface-tint/70">
                 <li><span className="hover:text-primary transition-colors text-left bg-transparent cursor-pointer">FAQ</span></li>
                 <li><span className="hover:text-primary transition-colors text-left bg-transparent cursor-pointer">Contact Us</span></li>
                 <li><span className="hover:text-primary transition-colors text-left bg-transparent cursor-pointer">Privacy Policy</span></li>
               </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-primary/10 text-sm text-surface-tint/50 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2026 EduConnect. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
               <span>Made with ♥ for learners</span>
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}
