"use client";
import { LEADERSHIP } from "@/data/leadership";

export default function AboutLeadership() {
  return (
    <section className="py-16 px-6 sm:px-12 lg:px-16 bg-white relative z-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto relative z-20">
          {/* Abstract SVGs */}
          <div className="absolute top-0 left-[-100px] w-32 h-32 text-[#3bb4ff]/30 hidden lg:block -z-10 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_20s_linear_infinite_reverse]">
              <polygon points="50,10 90,90 10,90" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
            </svg>
          </div>
          <div className="absolute top-0 right-[-100px] w-24 h-24 text-[#01134c]/20 hidden lg:block -z-10 pointer-events-none translate-y-10">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_25s_linear_infinite]">
               <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="3" />
               <line x1="50" y1="20" x2="50" y2="80" stroke="currentColor" strokeWidth="2" />
               <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Executive Leadership
          </h2>
          <p className="text-xl text-slate-600 font-medium">
            Guiding enterprise transformation through decades of collective industry experience, technical mastery, and strategic vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {LEADERSHIP.map((leader) => (
            <div key={leader.id} className="group relative flex flex-col">
              {/* Image Container */}
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden relative mb-6 shadow-md transition-all duration-500 group-hover:shadow-2xl">
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#01134c]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Text Info */}
              <div className="flex flex-col">
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-[#01134c] transition-colors">
                  {leader.name}
                </h3>
                <h4 className="text-[#3bb4ff] font-bold tracking-wide uppercase text-sm mb-4">
                  {leader.role}
                </h4>
                <p className="text-slate-600 leading-relaxed font-medium text-sm border-l-2 border-slate-200 pl-4">
                  {leader.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
