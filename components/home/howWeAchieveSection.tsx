"use client";
import React from 'react';
import { motion } from 'framer-motion';

const SERVICES = [
  {
    step: '01',
    title: 'Robust Infrastructure',
    desc: "We engineer resilient, high-availability IT infrastructures that act as the unshakable foundation for your enterprise's digital footprint.",
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200',
    colorBg: 'bg-[#f1c307]',
    colorText: 'text-[#f1c307]'
  },
  {
    step: '02',
    title: 'Data Engineering',
    desc: "Transform raw information into actionable intelligence. We build scalable data pipelines and architectural frameworks tailored for deep analytics.",
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    colorBg: 'bg-[#0a9905]',
    colorText: 'text-[#0a9905]'
  },
  {
    step: '03',
    title: 'Cyber Security',
    desc: "Military-grade threat defense. We deploy advanced encryption, zero-trust protocols, and proactive monitoring to safeguard your critical assets.",
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    colorBg: 'bg-[#3bb4ff]',
    colorText: 'text-[#3bb4ff]'
  },
  {
    step: '04',
    title: 'Cloud Development',
    desc: "Rapid deployment of cloud-native applications. We utilize microservices and serverless architectures to ensure infinite scalability and zero downtime.",
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
    colorBg: 'bg-[#0a9905]', // Using Green here instead of Navy for better visibility on dark card
    colorText: 'text-[#0a9905]'
  }
];

export default function HowWeAchieveSection() {
  return (
    <section className="w-full py-16 bg-[#010618] relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-32 relative z-20"
        >
          {/* Abstract SVG - Left */}
          <div className="absolute top-0 left-0 w-64 h-64 text-white/20 hidden lg:block -z-10 pointer-events-none transform -translate-x-1/2">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full animate-[spin_40s_linear_infinite_reverse]">
              <path d="M100,20 Q180,100 100,180 Q20,100 100,20" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
              <circle cx="100" cy="20" r="4" fill="#f1c307" className="animate-pulse" />
              <circle cx="100" cy="180" r="4" fill="#0a9905" className="animate-pulse" style={{ animationDelay: '1s' }} />
            </svg>
          </div>

          {/* Abstract SVG - Right */}
          <div className="absolute top-0 right-0 w-64 h-64 text-white/20 hidden lg:block -z-10 pointer-events-none transform translate-x-1/2">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
              <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="6" fill="#3bb4ff" className="animate-pulse" />
            </svg>
          </div>
          <div className="inline-block px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6 shadow-2xl">
            <span className="text-[#f1c307] text-sm font-black uppercase tracking-widest">Our Methodology</span>
          </div>
          <h2 className="text-white text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-8">
            How we <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3bb4ff] to-[#0a9905]">achieve</span> it.
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            Unite, Collaborate, Succeed. A step-by-step masterclass in how we transition your enterprise from legacy systems to the bleeding edge of technology.
          </p>
        </motion.div>

        {/* Stacking Cards Deck */}
        <div className="flex flex-col relative pb-32">
          {SERVICES.map((item, i) => {
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`sticky w-full h-[65vh] min-h-[500px] max-h-[700px] rounded-[2.5rem] overflow-hidden shadow-[0_-15px_50px_rgba(0,0,0,0.8)] border border-white/15 bg-[#01134c] ${i !== SERVICES.length - 1 ? 'mb-[30vh]' : 'mb-0'}`}
                style={{ 
                  top: `calc(15vh + ${i * 40}px)`, 
                  zIndex: i,
                }}
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[5s] hover:scale-105"
                  style={{ backgroundImage: `url(${item.image})` }}
                />

                {/* Glassmorphic/Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#01134c]/95 via-[#01134c]/60 to-[#01134c]/10" />
                
                {/* Content */}
                <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-center max-w-3xl">
                  
                  <div className="flex items-center gap-6 mb-8">
                     <span className="text-7xl md:text-8xl font-black text-white/70 select-none">
                       {item.step}
                     </span>
                     <div className={`w-20 h-2 ${item.colorBg} rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)]`} />
                  </div>
                  
                  <h3 className="text-white text-4xl md:text-5xl lg:text-6xl font-black mb-8 tracking-tight drop-shadow-lg">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed drop-shadow-lg">
                    {item.desc}
                  </p>

                </div>

                

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
