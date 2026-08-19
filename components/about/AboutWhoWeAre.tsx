export default function AboutWhoWeAre() {
  return (
    <section className="py-16 px-6 sm:px-12 lg:px-16 bg-slate-50 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Sticky Title Column */}
        <div className="w-full lg:w-1/3 relative z-20">
          <div className="sticky top-32">
            {/* Abstract SVG */}
            <div className="absolute -top-16 -left-16 w-48 h-48 text-[#0a9905]/20 hidden lg:block -z-10 pointer-events-none">
               <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_40s_linear_infinite]">
                  <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="2" transform="rotate(45 50 50)" strokeDasharray="5 5" />
                  <circle cx="50" cy="20" r="4" fill="#01134c" />
               </svg>
            </div>

            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#3bb4ff] mb-4">Corporate Identity</h2>
            <h3 className="text-5xl md:text-6xl font-black text-[#01134c] tracking-tight leading-none mb-8">
              Who We Are.
            </h3>
            <div className="h-1.5 w-24 bg-gradient-to-r from-[#f1c307] to-transparent rounded-full" />
          </div>
        </div>

        {/* Content Column */}
        <div className="w-full lg:w-2/3 flex flex-col gap-8 text-lg text-slate-600 leading-relaxed font-medium">
          <p className="text-lg font-medium text-slate-800 leading-snug">
            A results-driven IT consulting firm dedicated to helping organizations modernize, optimize, and grow through technology. 
          </p>
          <p>
            Deep technical expertise and a strong understanding of evolving industry trends deliver forward-looking solutions designed to address the complex demands of today’s digital environment. Strategic planning combined with proven engineering capabilities implements secure, scalable, and high-impact outcomes.
          </p>
          <p>
            Technology must act as a catalyst for business performance-not simply a support function. Aligning IT initiatives with organizational priorities strengthens operational efficiency, improves customer experiences, and accelerates innovation. Whether developing custom applications, enhancing cybersecurity, modernizing infrastructure, or leading enterprise-wide digital transformation, operations serve as a trusted extension of client teams to ensure seamless execution and measurable results.
          </p>
          <p>
            Backed by a highly skilled engineering team and a client-first approach, the focus remains on building long-term partnerships rooted in accountability and continuous improvement. A steadfast commitment to quality, adaptability, and innovation ensures organizations are equipped to meet today’s challenges and positioned to capitalize on tomorrow’s opportunities.
          </p>
        </div>

      </div>
    </section>
  );
}
