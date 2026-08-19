"use client";
import React from 'react';
import { INDUSTRIES } from '@/data/industries';

export default function IndustriesList() {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-transparent relative z-20 overflow-hidden">
      
      {/* Custom Keyframes for non-interactive continuous animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        @keyframes slow-pan {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
        .animate-slow-pan {
          animation: slow-pan 25s ease-in-out infinite;
        }
      `}} />

      <div className="max-w-[90rem] mx-auto flex flex-col border-t-2 border-slate-900">
        
        {INDUSTRIES.map((industry, index) => (
          <div 
            key={industry.id} 
            className="group flex flex-col lg:flex-row items-start lg:items-center justify-between py-16 lg:py-16 border-b border-slate-200 gap-8 lg:gap-16 hover:bg-white transition-colors duration-500 -mx-6 px-6 sm:-mx-12 sm:px-12 lg:-mx-24 lg:px-24"
          >
            {/* 1. Title Section (25%) */}
            <div className="w-full lg:w-[25%] flex flex-col relative">
              {/* Ambient Glow behind number */}
              <div className="absolute -left-10 top-0 w-32 h-32 bg-blue-100/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />
              
              {/* Abstract SVG Background for Text Block */}
              <div className="absolute -left-10 -top-10 w-48 h-48 text-slate-300 pointer-events-none z-0">
                <svg viewBox="0 0 100 100" fill="none" className={`w-full h-full opacity-20 ${index % 2 === 0 ? 'animate-[spin_50s_linear_infinite]' : 'animate-[spin_60s_linear_infinite_reverse]'}`}>
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
                  <circle cx="90" cy="50" r="3" fill="currentColor" />
                </svg>
              </div>
              
              <span className="text-slate-200 text-6xl md:text-8xl font-black mb-2 tracking-tighter transition-colors duration-500 group-hover:text-slate-300 relative z-10">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight group-hover:text-[#01134c] transition-colors duration-300 relative z-10">
                {industry.title}
              </h3>
            </div>

            {/* 2. Description Section (45%) */}
            <div className="w-full lg:w-[45%] flex flex-col justify-center">
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium mb-8">
                {industry.desc}
              </p>
              
              {/* Decorative Brand Accent Line */}
              <div className={`h-1.5 w-16 bg-gradient-to-r ${industry.color} rounded-full transition-all duration-700 group-hover:w-48 shadow-sm`} />
            </div>

            {/* 3. Image Section (30%) - Pill Shaped with Floating Animation */}
            <div className="w-full lg:w-[30%] h-64 lg:h-72 rounded-[3rem] overflow-hidden relative shadow-lg group-hover:shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
              <img 
                src={industry.image} 
                alt={industry.title} 
                className="absolute inset-0 w-full h-full object-cover animate-slow-pan group-hover:scale-110 transition-transform duration-[10s] ease-out"
                style={{ animationDelay: `${index * -2}s` }}
              />
              {/* Overlay for subtle color integration */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 via-transparent to-transparent mix-blend-overlay opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}
