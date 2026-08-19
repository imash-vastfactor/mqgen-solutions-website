"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function TestimonialCard({ data }: { data: any }) {
  return (
    <div className="w-[350px] md:w-[450px] shrink-0 bg-white rounded-[2rem] p-8 md:p-10 border border-slate-100 shadow-[0_15px_40px_rgba(1,19,76,0.06)] hover:shadow-[0_25px_60px_rgba(1,19,76,0.12)] transition-all duration-500 cursor-pointer flex flex-col justify-between">
      
      {/* Star Rating */}
      <div className="flex items-center gap-1 mb-6 text-[#f1c307]">
        {Array.from({ length: Math.min(5, parseInt(data.rating) || 5) }).map((_, i) => (
          <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
        ))}
      </div>

      {/* Quote Text */}
      <h4 className="text-lg md:text-xl font-medium leading-relaxed text-[#01134c] mb-10 text-justify font-sans">
        "{data.content || data.quote}"
      </h4>

      {/* Author Info */}
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-100 border-2 border-white shadow-sm shrink-0">
          {data.image ? (
            <img src={data.image} alt={data.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-[#01134c] to-[#3bb4ff] flex items-center justify-center text-white font-black text-xl">
              {data.name?.charAt(0) || "C"}
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <h5 className="text-base font-black text-[#01134c]">{data.name}</h5>
          <p className="text-[#0a9905] font-bold text-xs tracking-widest uppercase mt-0.5">
            {data.role} {data.company && `• ${data.company}`}
          </p>
        </div>
      </div>

    </div>
  );
}

export default function HomeTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => {
        let valid = (data.testimonials || []).filter((t: any) => t.content || t.quote);
        // Ensure we have enough items to loop seamlessly on massive screens
        while (valid.length > 0 && valid.length < 8) {
          valid = [...valid, ...valid];
        }
        setTestimonials(valid);
      });
  }, []);

  if (testimonials.length === 0) return null;

  // Split into two distinct rows for opposite scrolling
  const half = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, half);
  const row2 = testimonials.slice(half);

  return (
    <section className="py-24 bg-transparent relative z-20 overflow-hidden">
      
      {/* Global Marquee CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          animation: marquee-left 60s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 60s linear infinite;
        }
      `}} />

      <div className="max-w-[1500px] mx-auto px-6 mb-20 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative z-20"
        >
          {/* Abstract SVG - Left */}
          <div className="absolute top-0 left-0 w-56 h-56 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none transform -translate-x-[150%] -translate-y-4">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full animate-[spin_45s_linear_infinite]">
              <path d="M100,10 A90,90 0 1,1 10,100" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
              <circle cx="10" cy="100" r="5" fill="#01134c" className="animate-pulse" />
            </svg>
          </div>

          {/* Abstract SVG - Right */}
          <div className="absolute top-0 right-0 w-56 h-56 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none transform translate-x-[150%] -translate-y-4">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
               <path d="M20,100 Q100,20 180,100 T20,100" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
               <circle cx="100" cy="20" r="5" fill="#0a9905" className="animate-pulse" />
               <circle cx="180" cy="100" r="5" fill="#f1c307" className="animate-pulse" style={{ animationDelay: '1s' }} />
            </svg>
          </div>

          <div className="inline-block px-4 py-1.5 rounded-full border border-slate-200 bg-white mb-4 shadow-sm">
            <span className="text-[#0a9905] text-xs font-black uppercase tracking-widest">Client Feedback</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-[#01134c]">
            Industry <span className="text-[#3bb4ff]">Trust.</span>
          </h2>
        </motion.div>
      </div>

      {/* Infinite Scrolling Marquee Matrix */}
      <div className="relative w-full flex flex-col gap-6 md:gap-8 overflow-hidden py-4">
         
         {/* Edge Fade Overlays (Creates the illusion of cards emerging/disappearing) */}
         <div className="absolute top-0 left-0 w-[15vw] h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
         <div className="absolute top-0 right-0 w-[15vw] h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

         {/* Row 1: Scrolling Left */}
         <div className="flex w-max group">
            <div className="flex w-max gap-6 md:gap-8 pr-6 md:pr-8 animate-marquee-left group-hover:[animation-play-state:paused]">
              {[...row1, ...row1].map((t, i) => <TestimonialCard key={`r1-${i}`} data={t} />)}
            </div>
         </div>

         {/* Row 2: Scrolling Right */}
         <div className="flex w-max group ml-[-10vw]">
            <div className="flex w-max gap-6 md:gap-8 pr-6 md:pr-8 animate-marquee-right group-hover:[animation-play-state:paused]">
              {[...row2, ...row2].map((t, i) => <TestimonialCard key={`r2-${i}`} data={t} />)}
            </div>
         </div>

      </div>
    </section>
  );
}
