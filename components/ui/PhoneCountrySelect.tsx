"use client";
import { useState, useRef, useEffect } from 'react';
import { COUNTRY_CODES } from '@/lib/phone';

export default function PhoneCountrySelect({ value, onChange, className = '', focusColor = '#3bb4ff' }: { value: string; onChange: (code: string) => void; className?: string; focusColor?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  
  const selected = COUNTRY_CODES.find(c => c.code === value);
  
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);
  
  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-20 bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 outline-none transition-all text-slate-700 font-medium text-sm"
        style={focused ? { borderColor: focusColor, boxShadow: `0 0 0 1px ${focusColor}` } : {}}
      >
        {value}
      </button>
      {isOpen && (
        <div className="absolute z-50 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto w-56">
          {COUNTRY_CODES.map(c => (
            <button
              key={c.code}
              type="button"
              onClick={() => { onChange(c.code); setIsOpen(false); }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 transition-colors ${c.code === value ? 'bg-slate-100 text-[#01134c] font-bold' : 'text-slate-700'}`}
            >
              {c.country} ({c.code})
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
