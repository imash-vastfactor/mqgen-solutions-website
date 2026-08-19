"use client";
import React from 'react';

export default function ContactHero() {
  return (
    <section className="relative w-full h-[70vh] min-h-[430px] flex items-center justify-center overflow-hidden pt-32 pb-20 px-6 sm:px-12 lg:px-24">
      {/* Realistic Image Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=2000" 
          alt="Contact Us Background" 
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-6 shadow-xl">
          <span className="text-white text-xs font-bold uppercase tracking-widest drop-shadow-md">Contact Us</span>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight drop-shadow-2xl leading-[1.1]">
          <span className="text-white">Get In Touch With Our </span><br className="hidden md:block" />
          <span className="text-[#3bb4ff] drop-shadow-md">Global </span>
          <span className="text-[#f1c307] drop-shadow-md">Support.</span>
        </h1>
      </div>
    </section>
  );
}
