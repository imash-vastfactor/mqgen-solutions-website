"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export default function CareersPage() {
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => setJobs(data.careers || []));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-24 overflow-hidden flex items-center justify-center h-[70vh] min-h-[430px]">
        <div className="absolute inset-0 z-0 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="Careers Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center flex flex-col pt-16 items-center">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-xl animate-[fade-in-up_0.4s_ease-out_forwards]">
            <span className="text-white text-xs font-bold uppercase tracking-widest drop-shadow-md">Join Our Team</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1] animate-[fade-in-up_0.6s_ease-out_forwards]">
            <span className="text-white">Build The </span>
            <span className="text-[#3bb4ff]">Future</span> <br/>
            <span className="text-[#0a9905]">With Us.</span>
          </h1>
          <p className="text-xl text-blue-100 font-medium max-w-2xl leading-relaxed animate-[fade-in-up_0.8s_ease-out_forwards]">
            We are always looking for passionate engineers, designers, and strategists who want to solve complex problems and drive enterprise innovation.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24 px-6 sm:px-12 lg:px-24 relative z-20 overflow-hidden">
        {/* Abstract Background SVGs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] text-slate-200/50 pointer-events-none -z-10">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_200s_linear_infinite]">
            <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 8" />
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="5 20" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#f1c307] mb-4">Benefits</h2>
            <h3 className="text-4xl font-black text-slate-900 tracking-tight">Life at MQGen</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-[#3bb4ff]/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#3bb4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Continuous Learning</h4>
               <p className="text-slate-600 font-medium">Access to premium training platforms, certifications, and our internal advanced engineering cohorts.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-[#0a9905]/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#0a9905]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Global Flexibility</h4>
               <p className="text-slate-600 font-medium">Work from our state-of-the-art hubs or remotely. We value output and innovation over geographical presence.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-[#f1c307]/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#f1c307]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Comprehensive Wellness</h4>
               <p className="text-slate-600 font-medium">Premium health coverage, mental health days, and competitive wellness stipends for you and your family.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 px-6 sm:px-12 lg:px-24 bg-white relative z-20 border-t border-slate-100 overflow-hidden">
        {/* Abstract Background SVGs */}
        <div className="absolute top-[10%] -right-64 w-[800px] h-[800px] text-[#f1c307]/5 pointer-events-none -z-10">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_140s_linear_infinite_reverse]">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="10 10" />
          </svg>
        </div>
        <div className="absolute bottom-[10%] -left-64 w-[700px] h-[700px] text-[#3bb4ff]/5 pointer-events-none -z-10">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_110s_linear_infinite]">
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Open Positions</h2>
          </div>

          <div className="flex flex-col gap-4">
            {jobs.map((job) => (
              <a
                key={job.id}
                href={`mailto:info@mqgen.com?subject=Application for ${encodeURIComponent(job.title || 'Career Opportunity')}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-8 md:p-10 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 hover:bg-[#01134c] transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                <div className="flex-1 pr-0 sm:pr-8">
                  <h4 className="text-2xl font-black text-[#01134c] group-hover:text-white transition-colors mb-2">
                    {job.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 group-hover:text-blue-200 transition-colors mb-4">
                    <span className="font-medium">{job.department}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-blue-400 hidden sm:block" />
                    <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-blue-400 hidden sm:block" />
                    <span>{job.location}</span>
                    {job.workplace && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-blue-400 hidden sm:block" />
                        <span className="px-2 py-0.5 rounded bg-slate-200 group-hover:bg-[#3bb4ff]/20 group-hover:text-white text-xs font-bold uppercase tracking-widest">{job.workplace}</span>
                      </>
                    )}
                    <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-blue-400 hidden sm:block" />
                    <span>{job.type}</span>
                    {job.salary && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-blue-400 hidden sm:block" />
                        <span className="font-medium text-[#0a9905] group-hover:text-[#f1c307]">{job.salary}</span>
                      </>
                    )}
                  </div>
                  
                  {job.description && (
                    <div className="text-sm text-slate-600 group-hover:text-blue-100/80 mb-4 line-clamp-2 transition-colors" dangerouslySetInnerHTML={{ __html: job.description }} />
                  )}
                  {job.requirements && (
                    <div className="text-xs font-medium text-slate-500 group-hover:text-blue-200/80 line-clamp-1 transition-colors">
                      <span className="font-bold">Reqs:</span> <span dangerouslySetInnerHTML={{ __html: job.requirements.replace(/<[^>]*>?/gm, '') }} />
                    </div>
                  )}
                </div>
                <div className="mt-4 sm:mt-0">
                  <span className="text-[#3bb4ff] font-bold uppercase tracking-widest text-sm flex items-center gap-2 group-hover:text-[#f1c307] transition-colors">
                    Apply
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
}
