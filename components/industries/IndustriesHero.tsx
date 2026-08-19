"use client";
import React from 'react';

export default function IndustriesHero() {
  return (
    <section className="relative w-full h-[70vh] min-h-[430px] flex items-center justify-center overflow-hidden">
      {/* Absolute Realistic Image Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Corporate Industries Hero" 
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      <div className="relative z-20 text-center px-6 pt-16 max-w-5xl mx-auto mt-16">
        <div className="inline-block px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-xlshadow-xl">
          <span className="text-[#3bb4ff] text-sm font-bold uppercase tracking-[0.2em] drop-shadow-md">Cross-Industry Expertise</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-[1.05] drop-shadow-2xl">
          Our Core <span className="text-[#3bb4ff] drop-shadow-md">Domains.</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-200 leading-relaxed max-w-3xl mx-auto font-medium drop-shadow-md">
          We bring specialized digital transformation to the world's most critical sectors, building resilient architectures that redefine industry standards.
        </p>
      </div>
    </section>
  );
}
