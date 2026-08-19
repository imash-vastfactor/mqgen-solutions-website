"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// Perfect deterministic 4x2 grid configurations
const BENTO_LAYOUTS = [
  [
    "md:col-start-1 md:col-span-2 md:row-start-1 md:row-span-2", // Card 0: Large Left
    "md:col-start-3 md:col-span-2 md:row-start-1 md:row-span-1", // Card 1: Wide Top Right
    "md:col-start-3 md:col-span-1 md:row-start-2 md:row-span-1", // Card 2: Small Bot Right 1
    "md:col-start-4 md:col-span-1 md:row-start-2 md:row-span-1", // Card 3: Small Bot Right 2
  ],
  [
    "md:col-start-1 md:col-span-2 md:row-start-1 md:row-span-1", // Card 0: Wide Top Left
    "md:col-start-3 md:col-span-2 md:row-start-1 md:row-span-2", // Card 1: Large Right
    "md:col-start-1 md:col-span-1 md:row-start-2 md:row-span-1", // Card 2: Small Bot Left 1
    "md:col-start-2 md:col-span-1 md:row-start-2 md:row-span-1", // Card 3: Small Bot Left 2
  ],
  [
    "md:col-start-3 md:col-span-1 md:row-start-1 md:row-span-1", // Card 0: Small Top Right 1
    "md:col-start-4 md:col-span-1 md:row-start-1 md:row-span-1", // Card 1: Small Top Right 2
    "md:col-start-1 md:col-span-2 md:row-start-1 md:row-span-2", // Card 2: Large Left
    "md:col-start-3 md:col-span-2 md:row-start-2 md:row-span-1", // Card 3: Wide Bot Right
  ],
  [
    "md:col-start-1 md:col-span-1 md:row-start-1 md:row-span-1", // Card 0: Small Top Left 1
    "md:col-start-2 md:col-span-1 md:row-start-1 md:row-span-1", // Card 1: Small Top Left 2
    "md:col-start-1 md:col-span-2 md:row-start-2 md:row-span-1", // Card 2: Wide Bot Left
    "md:col-start-3 md:col-span-2 md:row-start-1 md:row-span-2", // Card 3: Large Right
  ]
];

const THEMES = [
  { bg: "bg-[#01134c]", text: "text-white", metric: "text-[#f1c307]", badge: "bg-white/10 text-white border-white/30" },
  { bg: "bg-[#f1c307]", text: "text-[#01134c]", metric: "text-white", badge: "bg-[#01134c]/10 text-[#01134c] border-[#01134c]/20" },
  { bg: "bg-[#3bb4ff]", text: "text-[#01134c]", metric: "text-white", badge: "bg-[#01134c]/10 text-[#01134c] border-[#01134c]/20" },
  { bg: "bg-[#0a9905]", text: "text-white", metric: "text-[#f1c307]", badge: "bg-white/10 text-white border-white/30" }
];

export default function HomeSuccessStories() {
  const [stories, setStories] = useState<any[]>([]);
  const [layoutIndex, setLayoutIndex] = useState(0);

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => setStories((data.success_stories || []).slice(0, 4))); // Exact 4 items needed for the perfect grid
  }, []);

  // Morphing Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setLayoutIndex(prev => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  if (stories.length < 4) return null;

  const activeLayout = BENTO_LAYOUTS[layoutIndex];

  return (
    <section className="relative w-full py-16 overflow-hidden bg-transparent">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Header */}
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 z-20">
          
          {/* Abstract SVG - Left */}
          <div className="absolute top-0 left-0 w-48 h-48 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none transform -translate-x-3/4 -translate-y-8">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full animate-[spin_30s_linear_infinite]">
              <polygon points="100,20 180,150 20,150" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="100" cy="20" r="5" fill="#f1c307" className="animate-pulse" />
            </svg>
          </div>

          {/* Abstract SVG - Right */}
          <div className="absolute top-0 right-0 w-64 h-64 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none transform translate-x-1/4 -translate-y-12">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
              <rect x="50" y="50" width="100" height="100" stroke="currentColor" strokeWidth="2" transform="rotate(45 100 100)" strokeDasharray="5 5"/>
              <circle cx="100" cy="29" r="6" fill="#3bb4ff" className="animate-pulse" />
              <circle cx="100" cy="171" r="6" fill="#0a9905" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-slate-200 bg-white mb-4 shadow-sm">
              <span className="text-[#0a9905] text-xs font-black uppercase tracking-widest">Enterprise Impact</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-[#01134c] max-w-2xl leading-[1.05]">
              Proven <span className="text-[#f1c307]">Results.</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/about-us"
              className="group inline-flex items-center gap-2 md:gap-3 text-[#01134c] font-black uppercase tracking-widest text-sm
                md:text-white md:px-8 md:py-4 md:rounded-xl md:bg-[#01134c] md:shadow-xl
                hover:text-[#f1c307] md:hover:bg-[#f1c307] md:hover:text-[#01134c] md:hover:-translate-y-1
                transition-all"
            >
              <span>View All Stories</span>
              <svg
                className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Morphing Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[minmax(220px,auto)_minmax(220px,auto)] gap-4 lg:gap-6">
          {stories.map((story, i) => {
            const currentClass = activeLayout[i];
            const theme = THEMES[i % THEMES.length];
            
            // Determine size constraints dynamically from the current class
            const isLarge = currentClass.includes("row-span-2");
            const isWide = currentClass.includes("col-span-2") && !isLarge;
            const isSmall = currentClass.includes("col-span-1");

            return (
              <motion.div
                layout
                key={story.title}
                transition={{ type: "spring", stiffness: 50, damping: 20, mass: 1 }}
                className={`col-span-1 ${currentClass} ${theme.bg} rounded-[2rem] border-none shadow-[0_15px_40px_rgba(1,19,76,0.15)] flex flex-col justify-between overflow-hidden relative group p-6 lg:p-8`}
              >
                 {/* Top Meta */}
                 <motion.div layout="position" className="relative z-10 flex justify-between items-start">
                    <span className={`inline-block px-4 py-1.5 rounded-full border text-[10px] md:text-xs font-black uppercase tracking-widest ${theme.badge}`}>
                      {story.industry || "Enterprise"}
                    </span>
                 </motion.div>

                 {/* Center/Bottom Content */}
                 <motion.div layout="position" className="relative z-10 mt-auto flex flex-col justify-end pt-6">
                    <motion.h2 
                      layout="position"
                      className={`font-black tracking-tighter mb-3 ${theme.metric} ${isSmall ? 'text-4xl lg:text-5xl' : 'text-5xl md:text-7xl lg:text-[85px] leading-none'}`}
                    >
                      {story.metric}
                    </motion.h2>

                    <AnimatePresence mode="wait">
                      {!isSmall && (
                        <motion.div
                          key="title-desc"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <h3 className={`text-2xl md:text-3xl font-black mb-4 leading-tight ${theme.text}`}>
                            {story.title}
                          </h3>
                          {isLarge && (
                            <p className={`font-medium text-base leading-relaxed opacity-80 ${theme.text} line-clamp-3 md:line-clamp-4 max-w-lg`}>
                              <span dangerouslySetInnerHTML={{ __html: story.desc }} />
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </motion.div>

                 {/* Decorative Overlay for visual depth */}
                 {isLarge && (
                   <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50 pointer-events-none" />
                 )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
