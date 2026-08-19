"use client";
import React, { useState } from 'react';
import { TESTIMONIALS } from "@/data/testimonials";

export default function AboutTestimonials() {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  
  // Split testimonials into two columns (5 items each)
  const col1 = TESTIMONIALS.slice(0, 5);
  const col2 = TESTIMONIALS.slice(5, 10);

  return (
    <section className="py-16 px-6 sm:px-12 lg:px-16 bg-slate-50 relative z-20 overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .animate-scroll-up {
          animation: scrollUp 20s linear infinite;
        }
        .animate-scroll-down {
          animation: scrollDown 20s linear infinite;
        }
        .animate-scroll-up:hover, .animate-scroll-down:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Left Text & Controls */}
      <div className="w-full lg:w-1/3 flex flex-col items-start relative z-20">
        {/* Abstract SVGs */}
        <div className="absolute top-0 left-[-80px] w-32 h-32 text-[#3bb4ff]/20 hidden lg:block -z-10 pointer-events-none transform -translate-y-5">
           <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_40s_linear_infinite]">
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" />
           </svg>
        </div>

        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#3bb4ff] mb-4">Client Voices</h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#01134c] tracking-tight mb-6">
          Industry Recognition.
        </h2>
        <p className="text-xl text-slate-600 font-medium leading-relaxed mb-12">
          Hear directly from the technology leaders and executives who trust our engineering capabilities to drive their enterprise operations forward.
        </p>
        
        {/* Up / Down Navigation Controls */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setScrollDirection('up')}
            className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 shadow-sm ${scrollDirection === 'up' ? 'bg-[#01134c] text-white border-[#01134c]' : 'border-[#01134c] text-[#01134c] hover:bg-[#01134c]/10'}`}
            aria-label="Scroll Up"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" /></svg>
          </button>
          <button 
            onClick={() => setScrollDirection('down')}
            className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 shadow-sm ${scrollDirection === 'down' ? 'bg-[#01134c] text-white border-[#01134c]' : 'border-[#01134c] text-[#01134c] hover:bg-[#01134c]/10'}`}
            aria-label="Scroll Down"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
          </button>
        </div>
      </div>

      {/* Right Continuous Scrolling Columns */}
      <div className="w-full lg:w-2/3 h-[600px] relative overflow-hidden flex gap-6 md:gap-8 mask-vertical-fades">
        
        {/* CSS Mask to fade top and bottom edges */}
        <div className="absolute inset-0 pointer-events-none z-10" style={{ background: 'linear-gradient(to bottom, #f8fafc 0%, transparent 15%, transparent 85%, #f8fafc 100%)' }} />

        {/* Column 1 - Duplicated for seamless loop */}
        <div className={`w-1/2 flex flex-col gap-6 md:gap-8 ${scrollDirection === 'up' ? 'animate-scroll-up' : 'animate-scroll-down'}`}>
          {[...col1, ...col1].map((testimonial, idx) => (
            <TestimonialCard key={`col1-${testimonial.id}-${idx}`} testimonial={testimonial} />
          ))}
        </div>

        {/* Column 2 - Duplicated for seamless loop (Offset direction by default for visual interest) */}
        <div className={`w-1/2 flex flex-col gap-6 md:gap-8 ${scrollDirection === 'up' ? 'animate-scroll-down' : 'animate-scroll-up'}`}>
          {[...col2, ...col2].map((testimonial, idx) => (
            <TestimonialCard key={`col2-${testimonial.id}-${idx}`} testimonial={testimonial} />
          ))}
        </div>

      </div>

    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: any }) {
  return (
    <div className="w-full bg-white p-8 md:p-10 rounded-[2.5rem] shadow-lg border border-slate-200/60 transition-all duration-300 transform hover:scale-[1.02]">
      <div className="text-6xl font-serif text-[#f1c307]/40 leading-none mb-2 relative -left-2">"</div>
      <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-medium mb-10 italic">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
        <img 
          src={testimonial.image} 
          alt={testimonial.name} 
          className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100"
        />
        <div>
          <h4 className="font-black text-[#01134c]">{testimonial.name}</h4>
          <p className="text-xs text-[#0a9905] font-bold uppercase tracking-widest mt-1">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
