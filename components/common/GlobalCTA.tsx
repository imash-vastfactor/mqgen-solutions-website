"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function GlobalCTA() {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-gradient-to-b from-white to-blue-50/50 relative z-20 overflow-hidden border-t border-slate-100">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#f1c307] rounded-full blur-[150px] opacity-[0.08] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#f1c307] rounded-full blur-[150px] opacity-[0.05] pointer-events-none" />
      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Abstract SVGs */}
        <div className="absolute top-0 left-[-100px] w-48 h-48 text-[#3bb4ff]/10 hidden md:block pointer-events-none transform -translate-y-10">
           <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_40s_linear_infinite]">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
              <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1" />
           </svg>
        </div>
        <div className="absolute top-0 right-[-100px] w-32 h-32 text-[#0a9905]/10 hidden md:block pointer-events-none transform translate-y-20">
           <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_50s_linear_infinite_reverse]">
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="3" strokeDasharray="4 8" />
              <circle cx="20" cy="50" r="5" fill="#f1c307" className="animate-pulse" />
           </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#f1c307] mb-6">Ready To Work With Us?</h2>
        <h2 className="text-5xl md:text-7xl font-black text-[#01134c] tracking-tight mb-8">
          Let's Engineer The Future.
        </h2>
        <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-2xl mb-12">
          Partner with our elite teams to modernize your infrastructure, optimize operations, and unlock scalable enterprise growth.
        </p>
        <Link
          href="/contact"
          className="group relative px-10 py-5 bg-[#01134c] text-white rounded-full font-black tracking-widest uppercase text-sm overflow-hidden transition-all hover:scale-105 shadow-xl hover:shadow-[#01134c]/20"
        >
          <span className="relative z-10 flex items-center gap-3">
            Contact Us Today
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </span>
          <div className="absolute inset-0 bg-[#3bb4ff] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </Link>
        </motion.div>
      </div>
    </section>
  );
}
