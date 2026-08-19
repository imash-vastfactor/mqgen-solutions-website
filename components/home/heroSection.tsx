'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useAnimation, PanInfo, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const CARDS = [
  {
    title: 'Cloud & AI Synergy',
    category: 'Cloud Solutions',
    desc: 'Seamlessly integrating Cloud Technologies and AI to drive rapid digital transformation.',
    subDesc: 'Leverage our state-of-the-art cloud architecture and predictive machine learning models to automate workflows, reduce operational overhead, and future-proof your enterprise data ecosystem.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Collaborative Excellence',
    category: 'Team Spirit',
    desc: 'Empowering innovation through cross-functional collaboration in our IT services.',
    subDesc: 'We believe that the best solutions are born from collective intelligence. Our agile teams work seamlessly with your in-house experts to deliver custom solutions that perfectly align with your vision.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Enterprise Architecture',
    category: 'Innovation',
    desc: 'Architecting and deploying robust, scalable enterprise IT solutions for your needs.',
    subDesc: 'From legacy system modernization to microservices deployment, our architectural frameworks are designed for maximum resilience, ensuring your platforms can handle hyper-growth without faltering.',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Machine Learning Intel',
    category: 'AI Solutions',
    desc: 'Delivering custom AI models and predictive analytics on scalable infrastructure.',
    subDesc: 'Transform raw data into actionable business intelligence. Our deep learning pipelines uncover hidden patterns, optimize decision-making, and give you a decisive competitive advantage in your market.',
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Agile IT Workforce',
    category: 'Team Support',
    desc: 'Fostering a culture of continuous learning to deliver reliable enterprise support.',
    subDesc: 'Our certified engineers and IT professionals operate as an extension of your team, providing 24/7 proactive monitoring, rapid incident response, and continuous operational improvements.',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Next-Gen Infrastructure',
    category: 'Architecture',
    desc: 'Deploying secure, high-performance solutions that elevate your ecosystem.',
    subDesc: 'We build the backbone of tomorrow’s digital businesses. Our infrastructure-as-code practices ensure consistent, automated, and secure environments across multi-cloud and hybrid deployments.',
    img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Advanced Integrations',
    category: 'Cloud & AI',
    desc: 'Elevating capabilities with IT solutions integrating cloud and cutting-edge AI.',
    subDesc: 'Break down data silos with robust API ecosystems and custom middleware. We connect your disparate enterprise applications into a unified, highly efficient, and synchronized platform.',
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1920',
  },
  {
    title: 'Continuous Delivery',
    category: 'DevOps',
    desc: 'Deploying enterprise IT solutions with automated pipelines for unparalleled speed.',
    subDesc: 'Accelerate your time-to-market. Our DevOps practices streamline the entire software development lifecycle, from automated testing protocols to seamless, zero-downtime production deployments.',
    img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1920',
  },
];
export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Autoplay functionality
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % CARDS.length);
    }, 5500); // 5.5s to let the user read
    return () => clearInterval(timer);
  }, [isHovered]);

  const nextIndex = (activeIndex + 1) % CARDS.length;
  const upcomingIndex = (activeIndex + 2) % CARDS.length;

  return (
    <section className="relative w-full h-[92vh] min-h-[620px] max-h-[720px] overflow-hidden flex items-center pt-23 pb-10 bg-transparent">
       
       {/* Abstract Background - Massive Tech Node Grid */}
       <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-0 left-1/4 w-[800px] h-[800px] text-[#01134c]/10 -translate-y-1/4">
            <svg viewBox="0 0 500 500" fill="none" className="w-full h-full animate-[spin_100s_linear_infinite]">
              <circle cx="250" cy="250" r="200" stroke="currentColor" strokeWidth="2" strokeDasharray="10 20" />
              <circle cx="250" cy="250" r="150" stroke="currentColor" strokeWidth="1" strokeDasharray="5 10" />
              <path d="M50,250 Q250,50 450,250 T50,250" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="250" r="6" fill="#0a9905" className="animate-pulse" />
              <circle cx="390" cy="110" r="8" fill="#f1c307" className="animate-pulse" style={{ animationDelay: '1s' }} />
              <circle cx="450" cy="250" r="6" fill="#3bb4ff" className="animate-pulse" style={{ animationDelay: '2s' }} />
            </svg>
          </div>
       </div>

       <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 relative z-10 flex flex-col xl:flex-row gap-6 h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}>
          
          {/* LEFT: MAIN BENTO FOCUS */}
          <div className="w-full xl:w-[70%] h-full relative group">
             <AnimatePresence mode="popLayout">
               <motion.div
                 key={`main-${activeIndex}`}
                 layoutId={`hero-card-${activeIndex}`}
                 initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                 animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                 exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)', zIndex: 50 }}
                 transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                 className="absolute inset-0 w-full h-full rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(1,19,76,0.15)]"
               >
                 {/* Image */}
                 <motion.div 
                   className="absolute inset-0 bg-cover bg-center"
                   style={{ backgroundImage: `url(${CARDS[activeIndex].img})` }}
                   animate={{ scale: [1.1, 1] }}
                   transition={{ duration: 10, ease: "easeOut" }}
                 />
                 
                 {/* Gradients to ensure text visibility */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90" />
                 <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent opacity-50" />
                 
                 {/* Content Overlay */}
                 <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-end max-w-4xl">
                   <motion.div
                     initial={{ opacity: 0, y: 30 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                   >
                     <div className="inline-block px-5 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md">
                        <span className="text-[#f1c307] font-black text-xs uppercase tracking-widest">{CARDS[activeIndex].category}</span>
                     </div>
                     <h1 
                       className="text-white text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6 transition-all duration-500"
                       style={{ textShadow: `0 0 25px ${['#3bb4ff', '#f1c307', '#0a9905'][activeIndex % 3]}` }}
                     >
                       {CARDS[activeIndex].title}
                     </h1>
                     <p className="text-white/90 font-medium text-lg md:text-xl leading-relaxed mb-10 max-w-2xl line-clamp-2 drop-shadow-lg">
                       {CARDS[activeIndex].desc}
                     </p>
                     
                     <div className="flex flex-wrap gap-4">
                       <Link href="/services" className="px-8 py-4 bg-[#f1c307] text-[#01134c] font-black uppercase tracking-widest text-sm rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(241,195,7,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                         Our Services
                       </Link>
                       <Link href="/contact" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-black uppercase tracking-widest text-sm rounded-xl hover:bg-white/20 transition-all">
                         Contact Us
                       </Link>
                     </div>
                   </motion.div>
                 </div>
               </motion.div>
             </AnimatePresence>
          </div>

          {/* RIGHT: BENTO THUMBNAILS (UP NEXT) */}
          <div className="hidden xl:flex w-[30%] h-full flex-col gap-6">
             
             {/* Next Card */}
             <div className="w-full h-[calc(50%-12px)] relative cursor-pointer group" onClick={() => setActiveIndex(nextIndex)}>
               <AnimatePresence mode="popLayout">
                 <motion.div
                   key={`next-${nextIndex}`}
                   layoutId={`hero-card-${nextIndex}`}
                   initial={{ opacity: 0, x: 50, scale: 0.9 }}
                   animate={{ opacity: 1, x: 0, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9, zIndex: 0 }}
                   transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                   className="absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden shadow-lg border border-slate-200/50"
                 >
                   <div 
                     className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                     style={{ backgroundImage: `url(${CARDS[nextIndex].img})` }}
                   />
                   <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
                   
                   <div className="absolute inset-0 p-8 flex flex-col justify-end">
                     <span className="text-[#3bb4ff] font-black text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-[#3bb4ff] animate-pulse" />
                       Up Next
                     </span>
                     <h3 className="text-white text-2xl font-black leading-tight drop-shadow-md">
                       {CARDS[nextIndex].title}
                     </h3>
                   </div>
                 </motion.div>
               </AnimatePresence>
             </div>

             {/* Upcoming Card */}
             <div className="w-full h-[calc(50%-12px)] relative cursor-pointer group" onClick={() => setActiveIndex(upcomingIndex)}>
               <AnimatePresence mode="popLayout">
                 <motion.div
                   key={`up-${upcomingIndex}`}
                   layoutId={`hero-card-${upcomingIndex}`}
                   initial={{ opacity: 0, y: 50, scale: 0.9 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9, zIndex: 0 }}
                   transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                   className="absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden shadow-lg border border-slate-200/50"
                 >
                   <div 
                     className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                     style={{ backgroundImage: `url(${CARDS[upcomingIndex].img})` }}
                   />
                   <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
                   
                   <div className="absolute inset-0 p-8 flex flex-col justify-end">
                     <span className="text-[#0a9905] font-black text-[10px] uppercase tracking-widest mb-2">Upcoming</span>
                     <h3 className="text-white text-xl font-black leading-tight drop-shadow-md opacity-90">
                       {CARDS[upcomingIndex].title}
                     </h3>
                   </div>
                 </motion.div>
               </AnimatePresence>
             </div>

          </div>

       </div>
    </section>
  )
}
