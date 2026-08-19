"use client";
import { useEffect, useState } from 'react';

export default function ContactInfo() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => {
        const s = data.contact_settings?.[0];
        if (s) setSettings(s);
      });
  }, []);

  const s = settings || {
    hub1_name: 'North America Hub',
    hub1_address: 'Atlanta, Georgia, 007',
    hub1_desc: 'Primary center for enterprise strategy, cloud architecture, and client relations.',
    hub2_name: 'Asia Pacific Hub',
    hub2_address: 'Hyderabad, Telangana, India',
    hub2_desc: 'Core engineering, 24/7 technical operations, and quality assurance labs.',
    phone: '+1 (678) 451-8121',
    email: 'info@mqgen.com',
    weekday_hours: '08:00 AM - 05:00 PM (EST)',
    weekend_hours: 'Closed',
  };

  const phoneHref = `tel:${s.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${s.email}`;

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-white relative z-20 border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Statement & Map */}
        <div className="w-full lg:w-1/2 flex flex-col relative">
          
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#0a9905] mb-4">Our Presence</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-8">
            Global Reach.<br />
            <span className="text-[#3bb4ff]">Local Expertise.</span>
          </h3>
          <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-md mb-12">
            With engineering hubs strategically located across the globe, we ensure continuous delivery, round-the-clock support, and localized operational knowledge.
          </p>

          {/* Abstract SVG World Map Background */}
          <div className="relative w-full h-64 text-slate-100 hidden sm:block">
            <svg viewBox="0 0 1000 500" fill="currentColor" className="w-full h-full absolute inset-0">
              <path d="M150,150 Q200,100 250,180 T350,120 T450,180 T550,120 T650,200 T750,100 T850,180" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="5,5" />
              {/* USA Dot */}
              <circle cx="200" cy="180" r="8" className="text-[#0a9905] animate-pulse" />
              <circle cx="200" cy="180" r="24" className="text-[#0a9905] opacity-20" />
              {/* India Dot */}
              <circle cx="700" cy="220" r="8" className="text-[#f1c307] animate-pulse" />
              <circle cx="700" cy="220" r="24" className="text-[#f1c307] opacity-20" />
            </svg>
          </div>
        </div>

        {/* Right Side: Elegant Vertical Directory */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-4 shadow-xl shadow-slate-200/50">
            
            <div className="flex flex-col">
              
              {/* Hub 1 */}
              <div className="group flex items-start gap-6 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-100">
                <div className="w-14 h-14 rounded-full bg-[#0a9905]/10 flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-6 h-6 text-[#0a9905]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-1">{s.hub1_name}</h4>
                  <p className="text-slate-500 font-light text-lg mb-2">{s.hub1_address}</p>
                  <p className="text-slate-600 text-lg">{s.hub1_desc}</p>
                </div>
              </div>

              {/* Hub 2 */}
              <div className="group flex items-start gap-6 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-100">
                <div className="w-14 h-14 rounded-full bg-[#f1c307]/10 flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-6 h-6 text-[#f1c307]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-1">{s.hub2_name}</h4>
                  <p className="text-slate-500 font-light text-lg mb-2">{s.hub2_address}</p>
                  <p className="text-slate-600 text-lg">{s.hub2_desc}</p>
                </div>
              </div>

              {/* Contact */}
              <div className="group flex items-start gap-6 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-100">
                <div className="w-14 h-14 rounded-full bg-[#3bb4ff]/10 flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-6 h-6 text-[#3bb4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Direct Hotline</h4>
                    <a href={phoneHref} className="text-lg font-black text-slate-900 hover:text-[#3bb4ff] transition-colors block">{s.phone}</a>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Email Desk</h4>
                    <a href={emailHref} className="text-lg font-black text-slate-900 hover:text-[#3bb4ff] transition-colors block">{s.email}</a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="group flex items-start gap-6 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-100">
                <div className="w-14 h-14 rounded-full bg-[#01134c]/10 flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-6 h-6 text-[#01134c]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div className="w-full">
                  <h4 className="text-xl font-black text-slate-900 mb-2">Operational Hours</h4>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-slate-600 font-medium text-lg">Monday - Friday</span>
                    <span className="text-slate-600 font-medium text-lg">{s.weekday_hours}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-600 font-medium text-lg">Weekend</span>
                    <span className="text-slate-600 font-medium text-lg">{s.weekend_hours}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
