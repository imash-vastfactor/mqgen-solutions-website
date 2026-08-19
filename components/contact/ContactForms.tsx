"use client";
import React, { useState } from 'react';
import { formatPhoneNumber, validatePhone } from "@/lib/phone";

export default function ContactForms() {
  const [activeTab, setActiveTab] = useState<'contact' | 'consult'>('contact');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  const saveToDb = async (collectionKey: string, record: any) => {
    try {
      const res = await fetch('/api/db');
      const db = await res.json();
      const existing = db[collectionKey] || [];
      await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...db, [collectionKey]: [...existing, { id: Date.now().toString(), date: new Date().toISOString(), ...record }] })
      });
    } catch (err) {
      console.error('Failed to save to DB', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setEmailError('');
    setPhoneError('');
    setNameError('');
    
    const formData = new FormData(e.currentTarget);
    const rawData = Object.fromEntries(formData.entries());
    const emailRegex = /[^@]+@[^@]+\.[^@]+/;
    if (!emailRegex.test(String(rawData.email))) {
      setEmailError('Please enter a valid email address');
      setStatus('idle');
      return;
    }
    const nameValue = activeTab === 'contact' ? `${rawData.first_name} ${rawData.last_name}` : String(rawData.full_name || '');
    const nameRegex = /[A-Za-z\s.'-]{2,}$/;
    if (!nameRegex.test(nameValue.trim())) {
      setNameError('Please enter a valid name without numbers');
      setStatus('idle');
      return;
    }
    const phoneValidation = validatePhone(String(rawData.phone || ''));
    if (!phoneValidation.valid) {
      setPhoneError(phoneValidation.error || 'Please enter a valid phone number');
      setStatus('idle');
      return;
    }
    
    // Map form fields to match the EmailJS template variables {{name}} and {{title}}
    const templateParams = {
      ...rawData,
      name: activeTab === 'contact' ? `${rawData.first_name} ${rawData.last_name}` : rawData.full_name,
      title: activeTab === 'contact' ? 'General Inquiry' : `Consultation Request: ${rawData.topic}`,
    };
    
    // Save to DB regardless of EmailJS
    if (activeTab === 'contact') {
      await saveToDb('contact_submissions', {
        name: templateParams.name,
        email: rawData.email,
        phone: rawData.phone,
        message: rawData.message,
        type: 'General Inquiry',
      });
    } else {
      await saveToDb('consultation_requests', {
        name: rawData.full_name,
        company: rawData.company_name,
        email: rawData.email,
        preferred_date: rawData.preferred_date,
        topic: rawData.topic,
        details: rawData.details,
        type: 'Consultation Request',
      });
    }
    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = activeTab === 'contact' ? process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CONTACT : process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CONSULT;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('idle');
      alert(`Missing EmailJS Configuration. Please check your .env.local file.\nService: ${serviceId}\nTemplate: ${templateId}\nKey: ${publicKey}`);
      return;
    }
    
    // Email.js REST API approach using ENV variables
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: templateParams
        })
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`EmailJS responded with ${response.status}: ${errorText}`);
      }
      
      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error("Failed to send email", err);
      setStatus('idle');
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-white relative z-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

        {/* Left Column: Context & Switcher */}
        <div className="w-full lg:w-1/3 flex flex-col relative z-20">
          {/* Abstract SVG */}
          <div className="absolute -top-10 -left-16 w-40 h-40 text-[#f1c307]/30 hidden lg:block -z-10 pointer-events-none">
             <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_60s_linear_infinite]">
                <path d="M10,50 Q50,10 90,50 T10,50" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="50" cy="10" r="3" fill="#0a9905" className="animate-pulse" />
             </svg>
          </div>

          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#3bb4ff] mb-4">Connect</h2>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-8">
            How Can We Help?
          </h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed mb-12">
            Select the type of inquiry below. Whether you have a general question or need to schedule a strategic engineering consultation, our team is ready to assist.
          </p>

          {/* Custom Tab Switcher */}
          <div className="flex flex-col gap-4 relative">
            <div className="absolute left-[2px] top-4 bottom-4 w-px bg-slate-200 -z-10" />

            <button
              onClick={() => setActiveTab('contact')}
              className={`cursor-pointer relative flex flex-col text-left py-4 pl-6 border-l-2 transition-all duration-300 ${activeTab === 'contact' ? 'border-[#01134c] bg-slate-50/50 rounded-r-xl' : 'border-transparent hover:border-slate-300'}`}
            >
              <span className={`text-sm font-bold uppercase tracking-wider mb-1 transition-colors ${activeTab === 'contact' ? 'text-[#3bb4ff]' : 'text-slate-400'}`}>General Inquiry</span>
              <span className={`text-lg font-bold transition-colors ${activeTab === 'contact' ? 'text-slate-900' : 'text-slate-500'}`}>Contact Form</span>
            </button>

            <button
              onClick={() => setActiveTab('consult')}
              className={`cursor-pointer relative flex flex-col text-left py-4 pl-6 border-l-2 transition-all duration-300 ${activeTab === 'consult' ? 'border-[#01134c] bg-slate-50/50 rounded-r-xl' : 'border-transparent hover:border-slate-300'}`}
            >
              <span className={`text-sm font-bold uppercase tracking-wider mb-1 transition-colors ${activeTab === 'consult' ? 'text-[#0a9905]' : 'text-slate-400'}`}>Strategic Planning</span>
              <span className={`text-lg font-bold transition-colors ${activeTab === 'consult' ? 'text-slate-900' : 'text-slate-500'}`}>Book a Consultation</span>
            </button>
          </div>
        </div>

        {/* Right Column: Forms */}
        <div className="w-full lg:w-2/3">
          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 md:p-12 shadow-xl shadow-slate-200/50 relative overflow-hidden min-h-[600px]">

            {/* Subtle background decoration depending on active tab */}
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none transition-colors duration-700 ${activeTab === 'contact' ? 'bg-[#3bb4ff]' : 'bg-[#0a9905]'}`} />

            {activeTab === 'contact' ? (
              <form key="contact-form" onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6 animate-[fade-in-up_0.4s_ease-out_forwards]">
                <h3 className="text-2xl font-black text-slate-900 mb-2">Send a Message</h3>

                {status === 'success' && (
                  <div className="bg-[#0a9905]/10 border border-[#0a9905]/20 text-[#0a9905] p-4 rounded-xl flex items-center gap-3 font-bold text-sm">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Message sent successfully!
                  </div>
                )}

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-500">First Name</label>
                     <input name="first_name" type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="John" onChange={e => { e.target.value = e.target.value.replace(/[0-9]/g, ''); setNameError(''); }} />
                   </div>
                   <div className="flex flex-col gap-2">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Last Name</label>
                     <input name="last_name" type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="Doe" onChange={e => { e.target.value = e.target.value.replace(/[0-9]/g, ''); setNameError(''); }} />
                   </div>
                   {nameError && <span className="text-[11px] text-red-500 font-medium md:col-span-2">{nameError}</span>}
                 </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                    <input name="email" type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="john@company.com" pattern="[^@]+@[^@]+\.[^@]+" title="Please enter a valid email address" onChange={() => setEmailError('')} />
                    {emailError && <span className="text-[11px] text-red-500 font-medium">{emailError}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone Number</label>
                    <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" onChange={e => { e.target.value = formatPhoneNumber(e.target.value); setPhoneError(''); }} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="+1(123)-222-1234" />
                    <span className="text-[11px] text-slate-400 font-medium">Enter your phone number</span>
                    {phoneError && <span className="text-[11px] text-red-500 font-medium">{phoneError}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</label>
                  <textarea name="message" required rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>

                <button type="submit" disabled={status === 'submitting'} className="cursor-pointer mt-4 w-full bg-[#01134c] disabled:opacity-50 text-white rounded-xl py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#3bb4ff] transition-colors shadow-md">
                  {status === 'submitting' ? 'Sending...' : 'Submit Message'}
                </button>
              </form>
            ) : (
              <form key="consult-form" onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6 animate-[fade-in-up_0.4s_ease-out_forwards]">
                <h3 className="text-2xl font-black text-slate-900 mb-2">Book a Consultation</h3>

                {status === 'success' && (
                  <div className="bg-[#0a9905]/10 border border-[#0a9905]/20 text-[#0a9905] p-4 rounded-xl flex items-center gap-3 font-bold text-sm">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Consultation request submitted successfully!
                  </div>
                )}

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</label>
                     <input name="full_name" type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="Jane Doe" onChange={e => { e.target.value = e.target.value.replace(/[0-9]/g, ''); setNameError(''); }} />
                   </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Company Name</label>
                    <input name="company_name" type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="Acme Corp" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Work Email</label>
                    <input name="email" type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all" placeholder="jane@acmecorp.com" pattern="[^@]+@[^@]+\.[^@]+" title="Please enter a valid email address" onChange={() => setEmailError('')} />
                    {emailError && <span className="text-[11px] text-red-500 font-medium">{emailError}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Preferred Date</label>
                    <input name="preferred_date" type="date" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all text-slate-700" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Topic of Discussion</label>
                  <select name="topic" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all text-slate-700">
                    <option value="Digital Transformation">Digital Transformation</option>
                    <option value="Cloud Infrastructure">Cloud Infrastructure</option>
                    <option value="Cybersecurity Audit">Cybersecurity Audit</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Additional Details</label>
                  <textarea name="details" required rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#01134c] focus:ring-1 focus:ring-[#01134c] transition-all resize-none" placeholder="Briefly describe your requirements..."></textarea>
                </div>

                <button type="submit" disabled={status === 'submitting'} className="cursor-pointer mt-4 w-full bg-[#0a9905] disabled:opacity-50 text-white rounded-xl py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#01134c] transition-colors shadow-md">
                  {status === 'submitting' ? 'Processing...' : 'Request Booking'}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
