"use client";
import React from 'react';
import Link from 'next/link';
import { SERVICES } from '@/data/services';

export default function ServicesGrid() {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-slate-50 relative z-20 -mt-10 overflow-hidden">
      {/* Global Background Abstract SVGs */}
      <div className="absolute top-1/4 -left-64 w-[800px] h-[800px] text-[#3bb4ff]/5 pointer-events-none -z-10">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_120s_linear_infinite]">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="5 10" />
        </svg>
      </div>
      <div className="absolute bottom-1/4 -right-64 w-[800px] h-[800px] text-[#f1c307]/5 pointer-events-none -z-10">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_100s_linear_infinite_reverse]">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="5 10" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <Link 
              key={i} 
              href={`/services/${service.id}`}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              {/* Image Header */}
              <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {/* Brand Accent Bar at top */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${service.bg}`} />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Quick View Button (appears on hover) */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out flex justify-end z-10">
                  <span className="bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    View Details
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </span>
                </div>
              </div>
              
              {/* Content Body */}
              <div className="p-8 flex flex-col flex-grow relative bg-white">
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-[#01134c] transition-colors duration-300">
                  {service.title}
                </h3>
                {/* line-clamp-3 ensures uniform heights despite massively varying descriptions */}
                <p className="text-slate-600 text-base leading-relaxed line-clamp-3 flex-grow">
                  {service.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
