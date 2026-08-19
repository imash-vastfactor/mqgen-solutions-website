"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  {
    num: '01',
    title: 'Data Integrations',
    desc: 'Enterprise-grade integration services that connect disparate applications, ensuring seamless workflows and real-time data synchronization across your entire ecosystem.',
    color: '#f1c307', // yellow
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920'
  },
  {
    num: '02',
    title: 'Cloud Migrations',
    desc: 'Zero-downtime data migrations ensuring complete data integrity. We transition your legacy infrastructure to modern, highly-available cloud platforms seamlessly.',
    color: '#0a9905', // green
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920'
  },
  {
    num: '03',
    title: 'Cloud Architecture',
    desc: 'Custom-built cloud infrastructures designed to boost efficiency, drastically optimize resources, and provide the ultimate scalable foundation for business growth.',
    color: '#3bb4ff', // blue
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1920'
  },
  {
    num: '04',
    title: 'Artificial Intelligence',
    desc: 'Deploy advanced predictive AI models and automation logic to eliminate manual tasks, uncover hidden insights, and drive impossibly smart decision-making.',
    color: '#01134c', // navy
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1920'
  }
];

export default function WhatWeDoSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
        {/* Header Section */}
        <div className="relative flex flex-col lg:flex-row gap-8 items-end justify-between mb-16 z-20">
          
          {/* Abstract SVG Tech Nodes Background */}
          <div className="absolute -top-32 -right-12 w-[800px] h-[400px] text-slate-100 hidden lg:block -z-10 pointer-events-none">
            <svg viewBox="0 0 1000 500" fill="currentColor" className="w-full h-full">
              {/* Complex network paths */}
              <path d="M100,400 C300,300 400,100 600,200 S800,400 900,100" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="6,6" />
              <path d="M200,450 C350,350 450,250 700,300" stroke="#cbd5e1" strokeWidth="1" fill="none" strokeDasharray="4,4" opacity="0.6"/>
              
              {/* Floating tech nodes */}
              <circle cx="600" cy="200" r="10" className="text-[#3bb4ff] animate-pulse" />
              <circle cx="600" cy="200" r="30" className="text-[#3bb4ff] opacity-10" />
              
              <circle cx="900" cy="100" r="8" className="text-[#f1c307] animate-pulse" style={{ animationDelay: '1s' }} />
              <circle cx="900" cy="100" r="24" className="text-[#f1c307] opacity-20" />

              <circle cx="300" cy="340" r="6" className="text-[#0a9905] animate-pulse" style={{ animationDelay: '0.5s' }} />
              <circle cx="300" cy="340" r="20" className="text-[#0a9905] opacity-20" />
            </svg>
          </div>

          <div className="max-w-3xl">
            <div className="inline-block px-5 py-2 rounded-full border border-[#01134c]/10 bg-[#01134c]/5 mb-6">
              <span className="text-[#01134c] text-xs font-black uppercase tracking-widest">What We Do</span>
            </div>
            <h2 className="text-[#01134c] text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight">
              Innovating business <br className="hidden lg:block"/> at the speed of thought.
            </h2>
          </div>
          <div className="lg:w-1/3 pb-2">
            <p className="text-gray-600 text-lg font-medium leading-relaxed border-l-4 border-[#0a9905] pl-6">
              We leverage highly-available cloud infrastructure, artificial intelligence, and seamless data integrations to elevate your technical operations.
            </p>
          </div>
        </div>

        {/* Expandable Accordion Gallery */}
        <div className="flex flex-col lg:flex-row h-[800px] lg:h-[550px] gap-4 w-full">
          {ITEMS.map((item, index) => {
            const isActive = activeIndex === index;
            
            return (
              <motion.div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                layout
                initial={{ borderRadius: 32 }}
                animate={{ 
                  flex: isActive ? 4 : 1,
                }}
                transition={{ type: "spring", stiffness: 250, damping: 30 }}
                className="relative h-full overflow-hidden cursor-pointer group rounded-[2rem] border border-gray-200 shadow-lg"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.img})` }}
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'bg-gradient-to-t from-black/90 via-black/40 to-black/10' : 'bg-black/60 group-hover:bg-black/50'}`} />

                {/* Content Container */}
                <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end overflow-hidden">
                   
                   {/* Animated Number Indicator */}
                   <motion.div 
                     layout="position"
                     className="mb-2"
                   >
                     <span 
                        className={`font-black transition-colors duration-500 ${isActive ? 'text-5xl md:text-6xl text-white' : 'text-4xl text-white/40'}`}
                        style={isActive ? { textShadow: `0 0 20px ${item.color}` } : {}}
                     >
                        {item.num}
                     </span>
                   </motion.div>

                   {/* Expandable Description */}
                   <AnimatePresence mode="wait">
                     {isActive && (
                       <motion.div
                         initial={{ opacity: 0, x: -20 }}
                         animate={{ opacity: 1, x: 0 }}
                         exit={{ opacity: 0, x: -20 }}
                         transition={{ duration: 0.3, delay: 0.1 }}
                         className="flex flex-col mt-2 w-[600px] max-w-[85vw]"
                       >
                         <h3 className="text-white text-3xl md:text-4xl lg:text-5xl font-black tracking-tight drop-shadow-md mb-4" style={{ textShadow: `0 0 20px ${item.color}` }}>
                           {item.title}
                         </h3>
                         <p className="text-gray-300 text-lg leading-relaxed max-w-xl border-l-4 pl-5" style={{ borderColor: item.color }}>
                           {item.desc}
                         </p>
                         
                         
                       </motion.div>
                     )}
                   </AnimatePresence>
                   
                </div>
              </motion.div>
            );
          })}
        </div>
        </motion.div>
      </div>
    </section>
  );
}
