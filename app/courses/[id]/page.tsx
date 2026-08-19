"use client";
import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { formatPhoneNumber, validatePhone } from "@/lib/phone";

const HighlightItem = ({ label, value }: { label: string, value?: string }) => {
  if (!value) return null;
  return (
    <div className="border border-[#e0e7ff] rounded-xl p-5 bg-white shadow-sm flex items-start gap-3">
      <div className="mt-1">
        <svg className="w-5 h-5 text-[#3bb4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <span className="text-sm font-bold text-slate-900">{value}</span>
      </div>
    </div>
  );
};

export default function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  const [program, setProgram] = useState<any>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', role: '', mode: 'Online' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  
  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => {
        const found = (data.trainings || []).find((t: any) => t.id === id);
        setProgram(found);
      });
  }, [id]);
  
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
        programId: program.id,
        programTitle: program.title,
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

  if (!program) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <main className="flex-grow flex items-center justify-center pt-32">
          <div className="text-xl font-bold text-slate-500">Loading course details...</div>
        </main>
        <Footer />
      </div>
    );
  }

  // Check if any highlights exist to conditionally render the section
  const hasHighlights = program.trainer_type || program.trainer_experience || program.lab_facility || 
    program.weekly_assessments || program.format || program.certifications_provided || 
    program.placement_assistance || program.duration || program.class_size || 
    program.hiring_partners || program.soft_skills_sessions;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-grow pb-24">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-24 overflow-hidden flex items-center min-h-[350px]">
          <div className="absolute inset-0 z-0 bg-black">
            <img 
              src={program.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000"} 
              alt={program.title} 
              className="w-full h-full object-cover opacity-40"
            />
          </div>

          <div className="max-w-6xl mx-auto relative z-10 w-full">
            <Link href="/courses" className="inline-flex items-center gap-2 pt-14 text-blue-200 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Courses
            </Link>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 max-w-4xl leading-[1.1] text-white mt-4">
              {program.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-[#0a9905] text-white rounded-full text-xs font-bold uppercase tracking-widest">
                {program.level}
              </span>
              <span className="px-3 py-1 bg-white text-slate-900 rounded-full text-xs font-bold uppercase tracking-widest">
                {program.format}
              </span>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-6 sm:px-12 lg:px-24">
          <div className="max-w-6xl mx-auto flex flex-col gap-12">
            
            {/* Key Highlights Grid */}
            {hasHighlights && (
              <div className="bg-[#f8faff] rounded-[2rem] p-8 md:p-12 border border-[#eef2ff]">
                <h2 className="text-2xl md:text-3xl font-black text-[#01134c] mb-8 tracking-tight uppercase">Key Highlights & Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <HighlightItem label="Trainer" value={program.trainer_type || program.instructor} />
                  <HighlightItem label="Years of Experience (Trainer)" value={program.trainer_experience} />
                  <HighlightItem label="Lab & Lab Faculty" value={program.lab_facility} />
                  <HighlightItem label="Weekly Assessments" value={program.weekly_assessments} />
                  <HighlightItem label="Course Delivery Mode" value={program.format} />
                  <HighlightItem label="Certifications Provided" value={program.certifications_provided} />
                  <HighlightItem label="Placement Assistance" value={program.placement_assistance} />
                  <HighlightItem label="Course Duration" value={program.duration} />
                  <HighlightItem label="Class Size" value={program.class_size} />
                  <HighlightItem label="Hiring Partners" value={program.hiring_partners} />
                  <HighlightItem label="Soft Skill & Interview Preparation Sessions" value={program.soft_skills_sessions} />
                </div>
              </div>
            )}
            
            {/* Introduction / Overview */}
            <div className="bg-[#f8faff] rounded-[2rem] p-8 md:p-12 border border-[#eef2ff]">
              <h2 className="text-2xl md:text-3xl font-black text-[#01134c] mb-6 tracking-tight uppercase">Introduction</h2>
              <div className="prose prose-slate prose-lg max-w-none prose-headings:text-[#01134c] prose-headings:font-bold prose-a:text-[#3bb4ff] prose-p:text-slate-700 prose-p:font-medium prose-p:leading-relaxed prose-p:text-justify prose-p:font-sans prose-li:font-medium prose-li:text-slate-700" dangerouslySetInnerHTML={{ __html: program.description }} />
            </div>
              
            {/* Curriculum */}
            {program.curriculum && (
              <div className="bg-[#f8faff] rounded-[2rem] p-8 md:p-12 border border-[#eef2ff]">
                <h2 className="text-2xl md:text-3xl font-black text-[#01134c] mb-6 tracking-tight uppercase">Curriculum</h2>
                <div className="prose prose-slate prose-lg max-w-none prose-headings:text-[#01134c] prose-headings:font-bold prose-a:text-[#3bb4ff] prose-p:text-slate-700 prose-p:font-medium prose-p:leading-relaxed prose-p:text-justify prose-p:font-sans prose-li:font-medium prose-li:text-slate-700" dangerouslySetInnerHTML={{ __html: program.curriculum }} />
              </div>
            )}

            {/* ── CTA: Download Curriculum ─────────────────────────── */}
            {program.curriculum_pdf && (
              <div className="bg-[#01134c] rounded-[2rem] p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="flex flex-col gap-1 text-center sm:text-left">
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-[#3bb4ff]">Course Material</span>
                  <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Download the Curriculum</h2>
                  <p className="text-white/60 font-medium text-sm mt-1">Get the full course outline and module breakdown as a PDF.</p>
                </div>
                <a
                  href={program.curriculum_pdf}
                  download="Curriculum.pdf"
                  className="flex-shrink-0 flex items-center gap-3 px-8 py-4 bg-white text-[#01134c] rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#f1c307] transition-colors whitespace-nowrap shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download PDF
                </a>
              </div>
            )}

            {/* ── CTA: Register Now ────────────────────────────────── */}
            <div className="bg-gradient-to-br from-[#0a9905] to-[#076b04] rounded-[2rem] p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="flex flex-col gap-1 text-center sm:text-left">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-white/60">Ready to Start?</span>
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Register for This Course</h2>
                <p className="text-white/70 font-medium text-sm mt-1">Secure your spot today - fill in your details and we'll confirm your enrolment.</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex-shrink-0 px-8 py-4 bg-white text-[#076b04] rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#f1c307] hover:text-[#01134c] transition-colors whitespace-nowrap shadow-lg hover:shadow-xl"
              >
                Register Now
              </button>
            </div>

          </div>
        </section>
      </main>
      

      
      {/* Registration Modal Overlay */}
      {isModalOpen && (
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
                <p className="text-slate-500 text-sm mb-6">Fill out the form below and we will contact you to confirm your registration.</p>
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

      <Footer />
    </div>
  );
}
