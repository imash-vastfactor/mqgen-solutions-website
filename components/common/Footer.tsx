"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Footer() {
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
    hub1_address: 'Atlanta, Georgia, 007',
    email: 'info@mqgen.com',
    phone: '+1(678)451-8121',
    social_whatsapp: '+1 (678) 451-8121'
  };

  return (
    <footer className="bg-[#00134b] text-white pt-20 pb-10 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        {/* Brand & Contact Info */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="inline-block">
            {/* Using a brightened/inverted logo for the dark footer */}
            <Image 
              src="/logo/logo.jpg" 
              alt="MQGen Logo" 
              width={260} 
              height={80} 
              className="h-20 w-auto object-contain" 
            />
          </Link>
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-[#f1c307] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span className="text-sm text-gray-300">{s.hub1_address}</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-[#f1c307] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <a href={`mailto:${s.email}`} className="text-sm text-gray-300 hover:text-[#f1c307] transition-colors">{s.email}</a>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-[#f1c307] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <a href={`tel:${s.phone.replace(/[^0-9+]/g, '')}`} className="text-sm text-gray-300 hover:text-[#f1c307] transition-colors">{s.phone}</a>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-4">
            {/* LinkedIn */}
            {s.social_linkedin && (
              <a href={s.social_linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0077B5] transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            )}
            {/* X / Twitter */}
            {s.social_twitter && (
              <a href={s.social_twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-black transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.857L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            )}
            {/* Facebook */}
            {s.social_facebook && (
              <a href={s.social_facebook} target="_blank" rel="noreferrer" aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1877F2] transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            )}
            {/* Instagram */}
            {s.social_instagram && (
              <a href={s.social_instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            )}
            {/* YouTube */}
            {s.social_youtube && (
              <a href={s.social_youtube} target="_blank" rel="noreferrer" aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF0000] transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            )}
            {/* WhatsApp */}
            {s.social_whatsapp && (
              <a href={`https://wa.me/${s.social_whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-bold text-white relative inline-block">
            Quick Links
            <span className="absolute left-0 -bottom-2 w-10 h-0.5 bg-[#f1c307]"></span>
          </h4>
          <ul className="flex flex-col gap-3 mt-2">
            {[
              { name: 'Home', path: '/' },
              { name: 'Capabilities', path: '/capabilities' },
              { name: 'Services', path: '/services' },
              { name: 'Industries', path: '/industries' },
              { name: 'Events', path: '/events' },
              { name: 'Courses', path: '/courses' },
              { name: 'Careers', path: '/careers' },
              { name: 'Blog', path: '/blog' }
            ].map((link) => (
              <li key={link.name}>
                <Link href={link.path} className="text-sm text-gray-300 hover:text-[#0a9905] transition-colors flex items-center gap-2 group">
                  <span className="text-[#3bb4ff] text-xs transform transition-transform group-hover:translate-x-1">▹</span> {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-bold text-white relative inline-block">
            Our Services
            <span className="absolute left-0 -bottom-2 w-10 h-0.5 bg-[#f1c307]"></span>
          </h4>
          <ul className="flex flex-col gap-3 mt-2">
            {[
              { name: 'Web Development',          slug: 'web-development' },
              { name: 'Mobile Application Design', slug: 'mobile-application-design' },
              { name: 'Data & Web Security',       slug: 'data-web-security' },
              { name: 'BI Analytics',              slug: 'bi-analytics' },
              { name: 'IT Consultancy',            slug: 'it-consultancy' },
              { name: 'Data Science & Engineering',slug: 'data-science-engineering' },
              { name: 'Machine Learning',          slug: 'machine-learning' },
              { name: 'Artificial Intelligence',   slug: 'artificial-intelligence' },
              { name: 'Augmented Reality',         slug: 'augmented-reality' },
            ].map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="text-sm text-gray-300 hover:text-[#0a9905] transition-colors flex items-center gap-2 group">
                  <span className="text-[#3bb4ff] text-xs transform transition-transform group-hover:translate-x-1">▹</span> {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* About Us */}
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-bold text-white relative inline-block">
            About Us
            <span className="absolute left-0 -bottom-2 w-10 h-0.5 bg-[#f1c307]"></span>
          </h4>
          <ul className="flex flex-col gap-3 mt-2">
            <li>
              <Link href="/about-us" className="text-sm text-gray-300 hover:text-[#0a9905] transition-colors flex items-center gap-2 group">
                <span className="text-[#3bb4ff] text-xs transform transition-transform group-hover:translate-x-1">▹</span> About Company
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-gray-300 hover:text-[#0a9905] transition-colors flex items-center gap-2 group">
                <span className="text-[#3bb4ff] text-xs transform transition-transform group-hover:translate-x-1">▹</span> Contact Us
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10">
        <p className="text-xs text-gray-400 text-center">
          © {new Date().getFullYear()} MQGen Solutions. All rights reserved.
        </p>
        <p className="text-xs text-gray-400 text-center mt-2 flex items-center justify-center gap-1.5">
          Powered by
          <a 
            href="https://www.vastfactor.io" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white font-bold hover:text-[#f1c307] transition-colors"
          >
            VastFactor
          </a>
        </p>
      </div>
      {/* WhatsApp Floating Button */}
      <a 
        href={`https://wa.me/${(s.social_whatsapp || s.phone || '').replace(/[^0-9]/g, '')}`} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center group"
        aria-label="Contact on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </footer>
  );
}
