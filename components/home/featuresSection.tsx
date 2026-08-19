"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FEATURES = [
  {
    title: 'Professional Service',
    desc: 'Our Corporate IT professional services deliver reliable, business-aligned solutions that improve performance, strengthen security, and enable innovation.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Experienced Team',
    desc: 'Our IT team brings deep expertise to complex challenges, designing solutions that improve operational efficiency, reduce risk, and accelerate results.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Enterprise Solutions',
    desc: 'Engineered for scalability and operational efficiency, our solutions enable organizations to execute strategic objectives with total confidence.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Data & Security',
    desc: 'We deliver robust web security services to strengthen your posture, safeguard critical systems, and protect sensitive information against threats.',
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: 'IT Consultancy',
    desc: 'End-to-end technology advisory services, encompassing cloud integration, AI solution delivery, and enterprise infrastructure transformation.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Artificial Intelligence',
    desc: 'Scalable, enterprise-grade AI solutions that enhance decision-making, optimize end-to-end processes, and accelerate intelligent innovation.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
  }
];

const FACES = [
  { transform: 'rotateY(0deg) translateZ(160px)', borderColor: 'border-[#3bb4ff]' }, // 0 Front
  { transform: 'rotateY(90deg) translateZ(160px)', borderColor: 'border-[#0a9905]' }, // 1 Right
  { transform: 'rotateY(180deg) translateZ(160px)', borderColor: 'border-[#f1c307]' }, // 2 Back
  { transform: 'rotateY(-90deg) translateZ(160px)', borderColor: 'border-[#01134c]' }, // 3 Left
  { transform: 'rotateX(90deg) translateZ(160px)', borderColor: 'border-[#3bb4ff]' }, // 4 Top
  { transform: 'rotateX(-90deg) translateZ(160px)', borderColor: 'border-[#0a9905]' }, // 5 Bottom
];

export default function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Map index to the exact rotation needed to bring that face to the front
  // We add a slight base offset (-15x, 25y) so it always looks 3D, never completely flat.
  const getRotation = (index: number) => {
    const bx = -15; 
    const by = 25;  
    switch(index) {
      case 0: return { rotateX: bx, rotateY: by };
      case 1: return { rotateX: bx, rotateY: -90 + by };
      case 2: return { rotateX: bx, rotateY: -180 + by };
      case 3: return { rotateX: bx, rotateY: 90 + by };
      case 4: return { rotateX: -90 + bx, rotateY: 0 + by };
      case 5: return { rotateX: 90 + bx, rotateY: 0 + by };
      default: return { rotateX: bx, rotateY: by };
    }
  };

  const targetRotation = getRotation(activeIndex);

  return (
    <section className="w-full py-16 relative overflow-x-clip bg-slate-50">
      <div className="max-w-[1500px] w-full mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-8 md:mb-12 relative z-20"
        >
          {/* Abstract SVG - Left of Title */}
          <div className="absolute top-0 left-0 w-64 h-64 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none transform -translate-x-1/2 -translate-y-8">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full animate-[spin_60s_linear_infinite]">
              <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 8" />
              <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 4" />
              <circle cx="20" cy="100" r="5" fill="#0a9905" className="animate-pulse" />
              <circle cx="180" cy="100" r="5" fill="#3bb4ff" className="animate-pulse" />
            </svg>
          </div>

          {/* Abstract SVG - Right of Title */}
          <div className="absolute top-0 right-0 w-64 h-64 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none transform translate-x-1/2 translate-y-8">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
              <path d="M0,50 L200,50 M0,100 L200,100 M0,150 L200,150" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M50,0 L50,200 M100,0 L100,200 M150,0 L150,200" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <rect x="95" y="95" width="10" height="10" fill="#f1c307" className="animate-pulse" />
              <circle cx="150" cy="50" r="4" fill="#01134c" className="animate-pulse" style={{ animationDelay: '1s' }}/>
            </svg>
          </div>
          {/* Abstract SVG Geometry Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] text-[#01134c]/10 hidden md:block -z-10 pointer-events-none">
            <svg viewBox="0 0 1200 600" fill="currentColor" className="w-full h-full">
              <path d="M100,300 Q300,100 600,300 T1100,300" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="8,8" />
              <path d="M200,500 L400,200 L800,450 L1000,150" stroke="#cbd5e1" strokeWidth="1.5" fill="none" opacity="0.7" />
              
              {/* Intersecting Pulse Nodes */}
              <circle cx="600" cy="300" r="12" className="text-[#01134c] animate-pulse" />
              <circle cx="600" cy="300" r="40" className="text-[#01134c] opacity-10" />

              <circle cx="400" cy="200" r="8" className="text-[#0a9905] animate-pulse" style={{ animationDelay: '0.3s' }} />
              <circle cx="400" cy="200" r="28" className="text-[#0a9905] opacity-20" />

              <circle cx="800" cy="450" r="10" className="text-[#3bb4ff] animate-pulse" style={{ animationDelay: '0.7s' }} />
              <circle cx="800" cy="450" r="32" className="text-[#3bb4ff] opacity-20" />
            </svg>
          </div>

          <div className="inline-block px-6 py-2 rounded-full border border-[#01134c]/10 bg-white/50 backdrop-blur-md mb-6 shadow-sm">
            <span className="text-[#0a9905] text-sm font-black uppercase tracking-widest">Specialized Expertise</span>
          </div>
          <h2 className="text-[#01134c] text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight max-w-4xl mb-8">
            Empowering Your <br className="hidden md:block"/> Digital Evolution
          </h2>
          <p className="text-gray-600 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
            We partner with organizations to architect and implement transformative IT strategies tailored for operational supremacy.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start relative">
          
          {/* Left: 3D Rotating Cube */}
          <div 
            className="w-full lg:w-[45%] flex justify-center items-center h-[350px] md:h-[500px] relative lg:sticky lg:top-32 z-20" 
            style={{ perspective: '1600px' }}
          >
            {/* Above Cube Abstract */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-[350px] h-[100px] text-[#01134c]/20 pointer-events-none hidden md:block z-0">
              <svg viewBox="0 0 350 100" fill="none" className="w-full h-full">
                <path d="M50,80 Q175,0 300,80" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="175" cy="40" r="5" fill="#01134c" className="animate-pulse" />
                <path d="M175,40 L175,80" stroke="#01134c" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
              </svg>
            </div>

            {/* Below Cube Abstract */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 w-[350px] h-[100px] text-[#01134c]/20 pointer-events-none hidden md:block z-0">
              <svg viewBox="0 0 350 100" fill="none" className="w-full h-full">
                <path d="M50,20 Q175,100 300,20" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="175" cy="60" r="5" fill="#0a9905" className="animate-pulse" />
                <path d="M175,20 L175,60" stroke="#0a9905" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
              </svg>
            </div>

            <motion.div 
               className="relative w-[280px] h-[280px] md:w-[320px] md:h-[320px] [--tz:140px] md:[--tz:160px]"
               style={{ transformStyle: 'preserve-3d' }}
               animate={{ rotateX: targetRotation.rotateX, rotateY: targetRotation.rotateY }}
               transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1.5 }}
            >
               {FEATURES.map((feat, i) => (
                 <div 
                   key={i} 
                   className={`absolute inset-0 overflow-hidden bg-white border-4 ${FACES[i].borderColor} rounded-2xl shadow-2xl`}
                   style={{ transform: FACES[i].transform.replace('160px', 'var(--tz, 160px)'), backfaceVisibility: 'hidden' }}
                 >
                   <img src={feat.image} alt={feat.title} className="w-full h-full object-cover opacity-90" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#01134c]/80 via-transparent to-transparent" />
                   <div className="absolute bottom-6 left-4 right-4 text-center">
                     <h4 className="text-white font-black text-xl md:text-2xl drop-shadow-md leading-tight">{feat.title}</h4>
                   </div>
                 </div>
               ))}
            </motion.div>
          </div>

          {/* Right: Interactive Text Accordion */}
          <div 
            className="w-full lg:w-[55%] flex flex-col gap-6 lg:pb-32"
          >
             {FEATURES.map((feat, i) => {
               const isActive = activeIndex === i;
               return (
                 <motion.button
                   key={i}
                   onViewportEnter={() => setActiveIndex(i)}
                   viewport={{ amount: 0.6, margin: "-10% 0px -20% 0px" }}
                   onClick={() => setActiveIndex(i)}
                   className={`text-left w-full p-6 md:p-8 rounded-[1.5rem] transition-all duration-500 overflow-hidden outline-none ${isActive ? 'bg-[#01134c] shadow-2xl scale-[1.02]' : 'bg-white hover:bg-slate-50 border border-slate-100 shadow-sm'}`}
                 >
                    <div className="flex items-center gap-6">
                       {/* Numeric Index */}
                       <div className={`text-xl font-black ${isActive ? 'text-[#f1c307]' : 'text-slate-300'}`}>
                         0{i + 1}
                       </div>
                       
                       <h3 className={`text-2xl md:text-3xl font-black transition-colors ${isActive ? 'text-white' : 'text-[#01134c]'}`}>
                         {feat.title}
                       </h3>
                    </div>
                    
                    <AnimatePresence>
                      {isActive && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <p className="text-blue-100/90 font-medium text-lg leading-relaxed pl-12 border-l-2 border-[#f1c307]/50 ml-2">
                            {feat.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </motion.button>
               )
             })}
          </div>

        </div>

      </div>
    </section>
  );
}
