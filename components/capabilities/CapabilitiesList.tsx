"use client";
import React from 'react';

const CAPABILITIES = [
  {
    title: "Enterprise Architecture",
    category: "Strategic Foundation",
    desc: "We design resilient, scalable, and secure IT architectures that align seamlessly with your long-term business objectives. Our enterprise-grade blueprints ensure technology serves as a catalyst for growth rather than a bottleneck.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    accent: "text-[#01134c]"
  },
  {
    title: "Data Engineering & BI",
    category: "Intelligence",
    desc: "Transform raw data into strategic assets. We build robust data pipelines, implement modern data lakes, and deploy advanced analytics to empower your leadership with real-time, actionable business intelligence.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    accent: "text-[#3bb4ff]"
  },
  {
    title: "Cloud Native Operations",
    category: "Modernization",
    desc: "Accelerate your digital transformation with our comprehensive cloud services. From seamless workload migrations to container orchestration and serverless architectures, we optimize your cloud footprint for maximum ROI.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
    accent: "text-[#0a9905]"
  },
  {
    title: "Cyber Security Posture",
    category: "Protection",
    desc: "Safeguard your most critical digital assets. We deploy military-grade security frameworks, conduct rigorous threat modeling, and ensure continuous compliance across your entire technology stack.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
    accent: "text-[#f1c307]"
  }
];

export default function CapabilitiesList() {
  return (
    <section className="bg-white pb-16">
      {/* Introduction */}
      <div className="max-w-4xl mx-auto text-center py-20 px-6 relative z-20">
        {/* Abstract SVGs */}
        <div className="absolute top-10 left-0 w-32 h-32 text-[#0a9905]/20 hidden md:block -z-10 pointer-events-none transform -translate-x-1/2">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_30s_linear_infinite]">
            <path d="M50,10 L90,50 L50,90 L10,50 Z" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="50" cy="10" r="4" fill="#01134c" className="animate-pulse" />
          </svg>
        </div>
        <div className="absolute top-10 right-0 w-40 h-40 text-[#f1c307]/30 hidden md:block -z-10 pointer-events-none transform translate-x-1/2">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" className="animate-[spin_40s_linear_infinite]" />
            <circle cx="90" cy="50" r="5" fill="#3bb4ff" className="animate-pulse" />
          </svg>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
          Capabilities that transform <span className="text-[#01134c]">enterprises.</span>
        </h2>
        <p className="text-slate-600 text-lg sm:text-xl leading-relaxed">
          Explore our core pillars of technological expertise. Each capability is backed by decades of collective experience and a relentless pursuit of innovation.
        </p>
      </div>

      {/* Alternating Layout */}
      <div className="flex flex-col">
        {CAPABILITIES.map((cap, i) => {
          const isEven = i % 2 === 0;
          return (
            <div key={i} className="group relative w-full overflow-hidden border-b border-slate-100 last:border-0">
              <div className={`max-w-7xl mx-auto flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}>
                
                {/* Image Side */}
                <div className="w-full lg:w-1/2 h-[400px] lg:h-[600px] overflow-hidden relative">
                  <div className="absolute inset-0 bg-slate-900 z-0">
                    <img 
                      src={cap.image} 
                      alt={cap.title}
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[10s] ease-out opacity-90 group-hover:opacity-100"
                    />
                  </div>
                  {/* Subtle Gradient overlay for depth */}
                  <div className={`absolute inset-0 bg-gradient-to-${isEven ? 'r' : 'l'} from-black/40 to-transparent pointer-events-none z-10`} />
                </div>

                {/* Text Side */}
                <div className="w-full lg:w-1/2 p-10 sm:p-16 lg:p-24 bg-white relative z-20 overflow-hidden">
                  {/* Abstract Background SVG for Text Block */}
                  <div className={`absolute ${isEven ? '-right-20 -top-10' : '-left-20 -bottom-10'} w-64 h-64 text-slate-300 pointer-events-none z-0`}>
                    <svg viewBox="0 0 100 100" fill="none" className={`w-full h-full opacity-20 ${isEven ? 'animate-[spin_50s_linear_infinite]' : 'animate-[spin_60s_linear_infinite_reverse]'}`}>
                      {isEven ? (
                        <>
                          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
                          <circle cx="90" cy="50" r="3" fill="currentColor" />
                          <circle cx="10" cy="50" r="3" fill="currentColor" />
                        </>
                      ) : (
                        <>
                          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
                          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" />
                        </>
                      )}
                    </svg>
                  </div>

                  <div className="flex flex-col justify-center h-full max-w-lg mx-auto lg:mx-0 relative z-10">
                    <div className="inline-block px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6 w-max shadow-sm">
                      <span className={`${cap.accent} text-xs font-bold uppercase tracking-widest`}>{cap.category}</span>
                    </div>
                    
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
                      {cap.title}
                    </h3>
                    
                    <p className="text-slate-600 text-lg leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
