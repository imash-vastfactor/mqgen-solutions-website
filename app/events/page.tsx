"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { formatPhoneNumber, validatePhone } from "@/lib/phone";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', role: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => setEvents([...(data.events || [])].reverse()));
  }, []);

  // ── Filter state ────────────────────────────────────────────────────────────
  const [search,       setSearch]       = useState('');
  const [sortBy,       setSortBy]       = useState<'newest'|'oldest'|'az'|'za'>('newest');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterFormat, setFilterFormat] = useState('');

  const categories = [...new Set(events.map(e => e.category).filter(Boolean))];
  const formats = [...new Set(events.map(e => e.format).filter(Boolean))];

  const filtered = events
    .filter(e => {
      const q = search.toLowerCase();
      const matchSearch = !q ||
        (e.title  || '').toLowerCase().includes(q) ||
        (e.format || '').toLowerCase().includes(q) ||
        (e.category  || '').toLowerCase().includes(q) ||
        (e.location || '').toLowerCase().includes(q) ||
        (e.date || '').toLowerCase().includes(q) ||
        (e.time || '').toLowerCase().includes(q);
      return matchSearch &&
        (!filterCategory  || e.category  === filterCategory) &&
        (!filterFormat || e.format === filterFormat);
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') return events.indexOf(b) - events.indexOf(a);
      if (sortBy === 'az')     return (a.title||'').localeCompare(b.title||'');
      if (sortBy === 'za')     return (b.title||'').localeCompare(a.title||'');
      return 0;
    });

  const hasFilters = search || filterCategory || filterFormat || sortBy !== 'newest';
  const clearAll   = () => { setSearch(''); setFilterCategory(''); setFilterFormat(''); setSortBy('newest'); };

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
      const registrations = db.event_registrations || [];
      const newRegistration = {
        id: Date.now().toString(),
        eventId: selectedEvent.id,
        eventTitle: selectedEvent.title,
        ...formData,
        date: new Date().toISOString()
      };

      await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...db, event_registrations: [...registrations, newRegistration] })
      });

      setStatus('success');
      setTimeout(() => {
        setSelectedEvent(null);
        setStatus('idle');
        setFormData({ name: '', email: '', phone: '', company: '', role: '' });
        setEmailError('');
        setPhoneError('');
        setNameError('');
      }, 3000);
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-[#f1c307] selection:text-[#01134c]">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-16 overflow-hidden flex items-center h-[70vh] min-h-[430px]">
          <div className="absolute inset-0 z-0 bg-black">
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=2000"
              alt="Events Background"
              className="w-full h-full object-cover opacity-50"
            />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-2 animate-[fade-in-up_0.6s_ease-out_forwards]">
              <span className="text-white">Connect.</span> <br />
              <span className="text-[#f1c307]">Learn. </span>
              <span className="text-[#3bb4ff]">Lead.</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 font-medium max-w-2xl leading-relaxed animate-[fade-in-up_0.8s_ease-out_forwards]">
              Join MQGen's exclusive conferences, workshops, and leadership panels designed for modern engineering professionals.
            </p>
          </div>
        </section>

        {/* Events Grid */}
        <section className="py-24 px-6 sm:px-12 lg:px-24 relative z-20 -mt-16 overflow-hidden">
          {/* Abstract Background SVGs */}
          <div className="absolute top-[10%] -left-64 w-[600px] h-[600px] text-[#3bb4ff]/5 pointer-events-none -z-10">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_120s_linear_infinite]">
              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="5 10" />
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
            </svg>
          </div>
          <div className="absolute bottom-[10%] -right-64 w-[800px] h-[800px] text-[#f1c307]/5 pointer-events-none -z-10">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_150s_linear_infinite_reverse]">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="20" cy="50" r="5" fill="currentColor" opacity="0.5" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto flex flex-col gap-8 relative z-10">

            {/* ── Filter Toolbar ──────────────────────────────────────────── */}
            <div className="mb-2 bg-white rounded-[2rem] border border-slate-200 shadow-sm p-5 md:p-6 flex flex-col gap-5">

              {/* Search and Dropdown Filters */}
              <div className="flex flex-col lg:flex-row gap-3">
                {/* Search */}
                <div className="relative flex-1">
                  <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  <input
                    type="text"
                    placeholder="Search by name, date, time, format, location…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all"
                  />
                </div>

                {/* Dropdowns Container */}
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  {/* Category Filter */}
                  {categories.length > 0 && (
                    <div className="relative w-full sm:w-auto">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                      <select
                        value={filterCategory}
                        onChange={e => setFilterCategory(e.target.value)}
                        className="pl-9 pr-8 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all w-full sm:w-48"
                      >
                        <option value="">All Categories</option>
                        {categories.map(c => (
                          <option key={c as string} value={c as string}>{c as React.ReactNode}</option>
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
                          <option key={f as string} value={f as string}>{f as React.ReactNode}</option>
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
                  <span className="text-xs text-slate-500 font-medium">{filtered.length} of {events.length} events shown</span>
                  <button onClick={clearAll} className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/></svg>
                    Clear all filters
                  </button>
                </div>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-16 border border-slate-200 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="text-slate-500 font-bold">No events match your filters.</p>
                <button onClick={clearAll} className="text-sm font-bold text-[#3bb4ff] hover:underline">Clear filters</button>
              </div>
            ) : filtered.map((event, index) => (
              <div
                key={event.id}
                className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-xl shadow-slate-200/40 border border-slate-100 hover:border-[#3bb4ff]/50 hover:shadow-2xl transition-all duration-300 flex flex-col gap-6 animate-[fade-in-up_0.8s_ease-out_forwards] overflow-hidden group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Clickable Card Area (opens modal) */}
                <div 
                  onClick={() => setSelectedEvent(event)} 
                  className="flex flex-col md:flex-row justify-between md:items-start gap-4 cursor-pointer"
                >
                  <div className="flex-1 relative flex gap-6 flex-col sm:flex-row">
                    {event.image && (
                      <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden shrink-0 border border-slate-100 shadow-sm relative group-hover:shadow-md transition-all">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-[#01134c]/10 mix-blend-overlay"></div>
                      </div>
                    )}
                    <div className="flex flex-col">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-[#01134c] text-[10px] font-black uppercase tracking-widest border border-slate-200">
                          {event.category || 'Event'}
                        </span>
                      </div>
                      <h4 className="text-2xl lg:text-3xl font-black text-[#01134c] group-hover:text-[#3bb4ff] transition-colors mb-3">
                        {event.title}
                      </h4>
                      {event.description && (
                        <div className="text-slate-600 font-medium leading-relaxed max-w-2xl line-clamp-2 prose prose-slate prose-p:text-justify prose-p:font-sans" dangerouslySetInnerHTML={{ __html: event.description }} />
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom: The Bar */}
                <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative z-10 mt-2">
                  <div className="flex flex-col sm:flex-row items-center gap-0 divide-y sm:divide-y-0 sm:divide-x divide-slate-300 w-full md:w-auto justify-center md:justify-start">
                    {/* Date */}
                    <div className="flex flex-col text-center md:text-left py-2 sm:py-0 sm:pr-6 w-full sm:w-auto">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5 justify-center md:justify-start">
                        <svg className="w-3.5 h-3.5 text-[#3bb4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        Date
                      </span>
                      <span className="text-[#01134c] font-black text-sm md:text-base mt-1">{event.date || '-'}</span>
                    </div>
                    {/* Time */}
                    <div className="flex flex-col text-center md:text-left py-2 sm:py-0 sm:px-6 w-full sm:w-auto">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5 justify-center md:justify-start">
                        <svg className="w-3.5 h-3.5 text-[#0a9905]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Time
                      </span>
                      <span className="text-[#01134c] font-black text-sm md:text-base mt-1">{event.time || '-'}</span>
                    </div>
                    {/* Location & Format */}
                    <div className="flex flex-col text-center md:text-left py-2 sm:py-0 sm:pl-6 w-full sm:w-auto">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5 justify-center md:justify-start">
                        <svg className="w-3.5 h-3.5 text-[#f1c307]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        Location & Format
                      </span>
                      <span className="text-[#01134c] font-black text-sm md:text-base mt-1">{event.location} {event.format && `(${event.format})`}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 w-full md:w-auto mt-2 md:mt-0">
                    <button 
                      onClick={() => setSelectedEvent(event)}
                      className="w-full md:w-auto px-8 py-3.5 bg-[#01134c] text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#3bb4ff] transition-colors whitespace-nowrap shadow-lg hover:shadow-xl text-center"
                    >
                      Register Now
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </section>
        {/* Registration Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fade-in-up_0.2s_ease-out_forwards]">
            <div className="bg-white rounded-3xl p-8 lg:p-12 max-w-2xl w-full shadow-2xl relative">
              <button
                onClick={() => { setSelectedEvent(null); setStatus('idle'); }}
                className="absolute top-6 right-6 text-slate-400 hover:text-[#01134c] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              {status === 'success' ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-[#0a9905]/10 text-[#0a9905] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-2">Registered!</h3>
                  <p className="text-slate-500">Your seat for {selectedEvent.title} is secured. We'll send an email shortly.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Register</h3>
                  <p className="text-slate-500 mb-8 font-medium">For <span className="text-[#3bb4ff] font-bold">{selectedEvent.title}</span></p>

                  <form onSubmit={handleRegister} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                        <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value.replace(/[0-9]/g, '') })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" />
                        {nameError && <span className="text-[11px] text-red-500 font-medium">{nameError}</span>}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Corporate Email</label>
                         <input type="email" required value={formData.email} onChange={e => { setFormData({ ...formData, email: e.target.value }); setEmailError(''); }} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" pattern="[^@]+@[^@]+\.[^@]+" title="Please enter a valid email address" />
                         {emailError && <span className="text-[11px] text-red-500 font-medium">{emailError}</span>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Company</label>
                        <input type="text" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Role</label>
                        <input type="text" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
                      <input type="tel" required inputMode="numeric" autoComplete="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: formatPhoneNumber(e.target.value) })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] outline-none transition-all" placeholder="+1(123)-222-1234" />
                      <span className="text-[11px] text-slate-400 font-medium">Enter your phone number</span>
                      {phoneError && <span className="text-[11px] text-red-500 font-medium">{phoneError}</span>}
                    </div>

                    <button type="submit" disabled={status === 'submitting'} className="mt-2 w-full bg-[#01134c] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold uppercase tracking-widest text-sm hover:bg-[#3bb4ff] transition-all shadow-xl">
                      {status === 'submitting' ? 'Processing...' : 'Confirm Registration'}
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
