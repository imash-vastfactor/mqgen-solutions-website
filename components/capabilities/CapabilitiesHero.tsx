"use client";
import React from 'react';

export default function CapabilitiesHero() {
  return (
    <section className="relative w-full h-[70vh] min-h-[430px] flex items-center justify-center overflow-hidden">
      {/* Realistic Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
          alt="Capabilities Hero" 
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      <div className="relative z-20 text-center pt-16 px-6 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl">
          <span className="text-[#3bb4ff] text-xs font-bold uppercase tracking-widest drop-shadow-md">Our Expertise</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-2xl">
          Engineered for <span className="text-[#f1c307] drop-shadow-md">Excellence.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl mx-auto drop-shadow-md font-medium">
          We combine deep industry knowledge with cutting-edge technology to architect solutions that drive measurable business outcomes and sustainable growth.
        </p>
      </div>
    </section>
  );
}
