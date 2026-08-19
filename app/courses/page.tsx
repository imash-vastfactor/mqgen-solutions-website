"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { formatPhoneNumber, validatePhone } from "@/lib/phone";

export default function TrainingProgramsPage() {
  const [programs, setPrograms] = useState<any[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', role: '', mode: 'Online' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => setPrograms([...(data.trainings || [])].reverse()));
  }, []);

  // ── Filter state ────────────────────────────────────────────────────────────
  const [search,       setSearch]       = useState('');
  const [sortBy,       setSortBy]       = useState<'newest'|'oldest'|'az'|'za'>('newest');
  const [filterLevel,  setFilterLevel]  = useState('');
  const [filterFormat, setFilterFormat] = useState('');

  const levels  = [...new Set(programs.map(p => p.level).filter(Boolean))];
  const formats = [...new Set(programs.map(p => p.format).filter(Boolean))];

  const filtered = programs
    .filter(p => {
      const q = search.toLowerCase();
      const matchSearch = !q ||
        (p.title  || '').toLowerCase().includes(q) ||
        (p.format || '').toLowerCase().includes(q) ||
        (p.level  || '').toLowerCase().includes(q) ||
        (p.duration || '').toLowerCase().includes(q);
      return matchSearch &&
        (!filterLevel  || p.level  === filterLevel) &&
        (!filterFormat || p.format === filterFormat);
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') return programs.indexOf(b) - programs.indexOf(a);
      if (sortBy === 'az')     return (a.title||'').localeCompare(b.title||'');
      if (sortBy === 'za')     return (b.title||'').localeCompare(a.title||'');
      return 0;
    });

  const hasFilters = search || filterLevel || filterFormat || sortBy !== 'newest';
  const clearAll   = () => { setSearch(''); setFilterLevel(''); setFilterFormat(''); setSortBy('newest'); };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setPhoneError('');
    setNameError('');
    const emailRegex = /[^@]+@[^@]+\.[^@]+/;
    if (!emailRegex.test(formData.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    const nameRegex = /[A-Za-z\s.'-]{2,}$/;
    if (!nameRegex.test(formData.name.trim())) {
      setNameError('Please enter a valid name without numbers');
      return;
    }
    const phoneValidation = validatePhone(formData.phone);
    if (!phoneValidation.valid) {
      setPhoneError(phoneValidation.error || 'Please enter a valid phone number');
      return;
    }
    setStatus('submitting');
    try {
      const dbRes = await fetch('/api/db');
      const db = await dbRes.json();
      const applications = db.training_applications || [];
      const newApplication = {
        id: Date.now().toString(),
        programId: selectedProgram.id,
        programTitle: selectedProgram.title,
        ...formData,
        date: new Date().toISOString()
      };
      
      await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...db, training_applications: [...applications, newApplication] })
      });
      
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', email: '', phone: '', company: '', role: '', mode: 'Online' });
        setEmailError('');
        setPhoneError('');
        setNameError('');
        setIsModalOpen(false);
      }, 3000);
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  const openRegisterModal = (program: any) => {
    setSelectedProgram(program);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-24 overflow-hidden flex items-center h-[70vh] min-h-[430px]">
        <div className="absolute inset-0 z-0 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000" 
            alt="Training Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <Link href="/events" className="inline-flex items-center gap-2 pt-14 text-blue-200 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Events
          </Link>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 max-w-4xl leading-[1.1] animate-[fade-in-up_0.4s_ease-out_forwards]">
            <span className="text-white">Accelerate Your</span> <br />
            <span className="text-[#0a9905]">Engineering </span>
            <span className="text-[#f1c307]">Career.</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 font-medium max-w-2xl leading-relaxed animate-[fade-in-up_0.6s_ease-out_forwards]">
            Intensive, expert-led training programs designed to upskill your teams in the latest cloud, security, and infrastructure technologies.
          </p>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 px-6 sm:px-12 lg:px-24 relative z-20">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#3bb4ff] mb-4">Curriculum</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Upcoming Courses
            </h3>
          </div>

          {/* Key Highlights Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 animate-[fade-in-up_0.6s_ease-out_forwards]">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#0a9905]/10 text-[#0a9905] rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h4 className="font-black text-slate-900 mb-2">Expert Instructors</h4>
              <p className="text-sm text-slate-600 font-medium">Learn from industry leaders with decades of hands-on enterprise experience.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#3bb4ff]/10 text-[#3bb4ff] rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h4 className="font-black text-slate-900 mb-2">Customizable Tracks</h4>
              <p className="text-sm text-slate-600 font-medium">Tailor your learning journey with flexible modules and practical real-world labs.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#f1c307]/10 text-[#f1c307] rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h4 className="font-black text-slate-900 mb-2">Global Recognition</h4>
              <p className="text-sm text-slate-600 font-medium">Earn certificates that are recognized by top tech enterprises worldwide.</p>
            </div>
          </div>
          {/* ── Filter Toolbar ──────────────────────────────────────────── */}
          <div className="mb-10 bg-white rounded-[2rem] border border-slate-200 shadow-sm p-5 md:p-6 flex flex-col gap-5">

            {/* Search and Dropdown Filters */}
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <input
                  type="text"
                  placeholder="Search by name, format, level, duration…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all"
                />
              </div>

              {/* Dropdowns Container */}
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                {/* Level Filter */}
                {levels.length > 0 && (
                  <div className="relative w-full sm:w-auto">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                    <select
                      value={filterLevel}
                      onChange={e => setFilterLevel(e.target.value)}
                      className="pl-9 pr-8 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all w-full sm:w-48"
                    >
                      <option value="">All Levels</option>
                      {levels.map(l => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Format Filter */}
                {formats.length > 0 && (
                  <div className="relative w-full sm:w-auto">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                    <select
                      value={filterFormat}
                      onChange={e => setFilterFormat(e.target.value)}
                      className="pl-9 pr-8 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all w-full sm:w-48"
                    >
                      <option value="">All Formats</option>
                      {formats.map(f => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Sort */}
                <div className="relative w-full sm:w-auto">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"/></svg>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value as any)}
                    className="pl-9 pr-8 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all w-full sm:w-48"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="az">A → Z</option>
                    <option value="za">Z → A</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Clear all */}
            {hasFilters && (
              <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-medium">{filtered.length} of {programs.length} courses shown</span>
                <button onClick={clearAll} className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/></svg>
                  Clear all filters
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-8">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-16 border border-slate-200 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="text-slate-500 font-bold">No courses match your filters.</p>
                <button onClick={clearAll} className="text-sm font-bold text-[#3bb4ff] hover:underline">Clear filters</button>
              </div>
            ) : filtered.map((program, index) => (
              <div 
                key={program.id}
                className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-xl shadow-slate-200/40 border border-slate-100 hover:border-[#3bb4ff]/50 hover:shadow-2xl transition-all duration-300 flex flex-col gap-6 animate-[fade-in-up_0.8s_ease-out_forwards] overflow-hidden group relative"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Clickable Card Area (everything except the bottom action bar) */}
                <Link href={`/courses/${program.id}`} className="flex flex-col md:flex-row justify-between md:items-start gap-4 cursor-pointer">
                  <div className="flex-1 pr-12 relative">
                    <h4 className="text-2xl lg:text-3xl font-black text-[#01134c] group-hover:text-[#3bb4ff] transition-colors mb-3">
                      {program.title}
                    </h4>
                    <div className="text-slate-600 font-medium leading-relaxed max-w-4xl line-clamp-2 prose prose-slate prose-p:text-justify prose-p:font-sans" dangerouslySetInnerHTML={{ __html: program.description }} />
                  </div>
                  
                  <div className="flex flex-col items-end gap-3 flex-shrink-0">
                    {program.level && (
                      <span className="px-4 py-2 bg-[#01134c]/5 text-[#01134c] rounded-full text-xs font-bold uppercase tracking-widest border border-[#01134c]/10">
                        {program.level}
                      </span>
                    )}
                    {/* Navigation Arrow */}
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#3bb4ff] group-hover:text-white transition-all transform group-hover:-rotate-45 mt-2 shadow-sm border border-slate-100">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                  </div>
                </Link>

                {/* Bottom: The Bar (Interactive) */}
                <div className="w-full bg-white border border-[#01134c]/20 rounded-2xl py-4 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative z-10">
                  <div className="flex items-center gap-6 divide-x divide-slate-200 w-full md:w-auto justify-center md:justify-start">
                    <div className="flex flex-col text-center md:text-left">
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Course Duration</span>
                      <span className="text-[#01134c] font-black text-base md:text-lg">{program.duration || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col pl-6 text-center md:text-left">
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Training Format</span>
                      <span className="text-[#01134c] font-black text-base md:text-lg">{program.format || 'Online / Offline'}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    {program.curriculum_pdf ? (
                      <a 
                        href={program.curriculum_pdf}
                        download={`${program.title}-Curriculum.pdf`}
                        target="_blank" rel="noreferrer"
                        className="w-full sm:w-auto px-6 py-3.5 bg-white border-2 border-[#01134c] text-[#01134c] rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#01134c] hover:text-white transition-colors whitespace-nowrap text-center flex items-center justify-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        Download Curriculum
                      </a>
                    ) : (
                      <button 
                        disabled
                        className="w-full sm:w-auto px-6 py-3.5 bg-slate-50 border-2 border-slate-200 text-slate-400 rounded-full font-bold uppercase tracking-widest text-[10px] whitespace-nowrap text-center flex items-center justify-center gap-2 cursor-not-allowed"
                        title="Curriculum not uploaded yet"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        No PDF Available
                      </button>
                    )}
                    <button 
                      onClick={() => openRegisterModal(program)}
                      className="w-full sm:w-auto px-6 py-4 bg-[#01134c] text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#3bb4ff] transition-colors whitespace-nowrap shadow-lg hover:shadow-xl text-center"
                    >
                      Register Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* Registration Modal Overlay */}
      {isModalOpen && selectedProgram && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-[2rem] p-8 max-w-md w-full relative z-10 shadow-2xl border border-slate-100 animate-[fade-in-up_0.3s_ease-out_forwards]">
            
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            {status === 'success' ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-[#0a9905]/10 text-[#0a9905] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Successfully Registered!</h3>
                <p className="text-slate-500 text-sm">We have received your application and will be in touch shortly.</p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Register Now</h3>
                <p className="text-slate-500 text-sm mb-6">Fill out the form below and we will contact you to confirm your registration for {selectedProgram.title}.</p>
                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value.replace(/[0-9]/g, '')})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" />
                    {nameError && <span className="text-[11px] text-red-500 font-medium">{nameError}</span>}
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                       <input type="email" required value={formData.email} onChange={e => { setFormData({...formData, email: e.target.value}); setEmailError(''); }} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" pattern="[^@]+@[^@]+\.[^@]+" title="Please enter a valid email address" />
                       {emailError && <span className="text-[11px] text-red-500 font-medium">{emailError}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
                    <input type="tel" required inputMode="numeric" autoComplete="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: formatPhoneNumber(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" placeholder="+1(123)-222-1234" />
                    <span className="text-[11px] text-slate-400 font-medium">Enter your phone number</span>
                    {phoneError && <span className="text-[11px] text-red-500 font-medium">{phoneError}</span>}
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Training Format</label>
                    <select value={formData.mode} onChange={e => setFormData({...formData, mode: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all appearance-none cursor-pointer text-slate-700 font-medium">
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>
                  
                  <button type="submit" disabled={status === 'submitting'} className="mt-4 w-full bg-[#0a9905] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold uppercase tracking-widest text-sm hover:bg-[#01134c] transition-all shadow-xl">
                    {status === 'submitting' ? 'Processing...' : 'Submit Request'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      </main>
      <Footer />
    </div>
  );
}
