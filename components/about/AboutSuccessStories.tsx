"use client";
import React, { useState, useEffect } from 'react';
import { SUCCESS_STORIES } from "@/data/success-stories";

export default function AboutSuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeStory = SUCCESS_STORIES[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SUCCESS_STORIES.length);
    }, 6000); // 6 seconds per story
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 px-6 sm:px-12 lg:px-16 bg-white relative z-20 border-t border-slate-100 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-16 text-center max-w-3xl mx-auto relative z-20">
          {/* Abstract SVGs */}
          <div className="absolute top-0 left-[-80px] w-32 h-32 text-[#0a9905]/20 hidden lg:block -z-10 pointer-events-none transform -translate-y-5">
             <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_50s_linear_infinite_reverse]">
                <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="85" cy="50" r="4" fill="#01134c" />
             </svg>
          </div>
          <div className="absolute top-0 right-[-80px] w-24 h-24 text-[#f1c307]/30 hidden lg:block -z-10 pointer-events-none transform translate-y-10">
             <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_30s_linear_infinite]">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
             </svg>
          </div>

          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#0a9905] mb-4">Enterprise Impact</h2>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#01134c] tracking-tight mb-6">
            Proven Outcomes.
          </h2>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">
            Measurable results delivered across complex enterprise environments.
          </p>
        </div>

        {/* Cinematic Auto-Fading Single Card */}
        <div className="relative w-full min-h-[550px] md:min-h-[450px] bg-slate-50 rounded-[3rem] border border-slate-200 shadow-xl flex items-center justify-center p-12 md:p-8 text-center overflow-hidden">
          
          {/* Aesthetic Background Gradients - Reduced Blue, added Green/Yellow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#0a9905]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#f1c307]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

          {/* Animated Content Wrapper */}
          <div key={activeStory.id} className="relative z-10 flex flex-col items-center animate-[fade-in-up_0.8s_ease-out_forwards] max-w-3xl">
            
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#3bb4ff] mb-4">
              {activeStory.industry}
            </span>

            {/* Changed metric to Green */}
            <span className="text-6xl md:text-8xl font-black text-[#0a9905] tracking-tighter mb-6 drop-shadow-sm">
              {activeStory.metric}
            </span>
            
            {/* Changed badge to Yellow accents */}
            <div className="inline-flex w-max px-5 py-2.5 rounded-full border border-[#f1c307]/50 bg-white text-[#01134c] text-sm font-bold tracking-wider mb-8 shadow-sm">
              Client: {activeStory.client}
            </div>

            <h3 className="text-2xl md:text-4xl font-bold text-[#01134c] mb-4">
              {activeStory.title}
            </h3>
            
            <p className="text-lg md:text-2xl text-slate-600 leading-relaxed font-medium">
              {activeStory.desc}
            </p>

          </div>

          {/* Continuous Progress Bar at the bottom of the card */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-200">
            <div 
              key={`progress-${activeStory.id}`} 
              className="h-full bg-gradient-to-r from-[#0a9905] via-[#3bb4ff] to-[#f1c307] animate-[progress_6s_linear_forwards]" 
            />
          </div>

        </div>

      </div>

      {/* Progress keyframe */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}} />
    </section>
  );
}
