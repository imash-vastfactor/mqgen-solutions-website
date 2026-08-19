"use client";
import React, { useState } from 'react';
import { DB } from '../types';

type Props = { db: DB; onSave: (updatedDb: DB) => Promise<void> };

// Footer settings are stored inside contact_settings[0] since they share the same data
const FOOTER_FIELDS = [
  { group: '📍 Address & Location', color: '#0a9905', fields: [
    { key: 'hub1_address', label: 'Primary Hub Address (shows in footer)', icon: '📍', multiline: false },
  ]},
  { group: '📞 Contact Details', color: '#3bb4ff', fields: [
    { key: 'phone', label: 'Phone Number', icon: '📞', multiline: false },
    { key: 'email', label: 'Email Address', icon: '✉️', multiline: false },
  ]},
  { group: '🔗 Social Media Links', color: '#8b5cf6', fields: [
    { key: 'social_linkedin',  label: 'LinkedIn URL',  icon: 'in', multiline: false },
    { key: 'social_twitter',   label: 'X / Twitter URL', icon: '𝕏', multiline: false },
    { key: 'social_facebook',  label: 'Facebook URL',  icon: 'f',  multiline: false },
    { key: 'social_instagram', label: 'Instagram URL', icon: '📷', multiline: false },
    { key: 'social_youtube',   label: 'YouTube URL',   icon: '▶', multiline: false },
    { key: 'social_whatsapp',  label: 'WhatsApp Number', icon: '💬', multiline: false },
  ]},
];

export default function FooterSettingsTab({ db, onSave }: Props) {
  const s = db.contact_settings?.[0] || {} as any;
  const [editing, setEditing] = useState<Record<string, string | null>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);

  const startEdit = (key: string) => setEditing(prev => ({ ...prev, [key]: s[key] ?? '' }));
  const cancelEdit = (key: string) => setEditing(prev => { const n = { ...prev }; delete n[key]; return n; });

  const saveField = async (key: string) => {
    setSaving(true);
    let current = [...(db.contact_settings || [])];
    if (current.length === 0) current.push({ id: Date.now().toString() });
    current[0] = { ...current[0], [key]: editing[key] };
    await onSave({ ...db, contact_settings: current });
    setEditing(prev => { const n = { ...prev }; delete n[key]; return n; });
    setSaved(key);
    setSaving(false);
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div className="flex flex-col gap-6 animate-[fade-in-up_0.4s_ease-out_forwards]">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h3 className="text-xl md:text-2xl font-black text-[#01134c] tracking-tight">Footer Settings</h3>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage all content that appears in the site-wide footer.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#0a9905]/10 text-[#0a9905] rounded-full text-xs font-bold uppercase tracking-widest border border-[#0a9905]/20">
          <span className="w-2 h-2 rounded-full bg-[#0a9905] animate-pulse" />
          Live Sync
        </div>
      </div>

      {/* Live Footer Preview Strip */}
      <div className="bg-[#01134c] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-sm">
        <div className="flex-1 flex flex-col gap-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-300/60">Current Footer Preview</span>
          <div className="flex flex-wrap gap-4 mt-2">
            <span className="text-white/70">📍 {s.hub1_address || 'Address not set'}</span>
            <span className="text-white/70">📞 {s.phone || 'Phone not set'}</span>
            <span className="text-white/70">✉️ {s.email || 'Email not set'}</span>
          </div>
        </div>
        <a href="/" target="_blank" className="shrink-0 px-4 py-2 bg-white/10 hover:bg-[#3bb4ff] text-white rounded-full text-xs font-bold transition-colors flex items-center gap-2">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          View Live Site
        </a>
      </div>

      {/* Field Groups */}
      {FOOTER_FIELDS.map(({ group, color, fields }) => (
        <div key={group} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100" style={{ borderLeftColor: color, borderLeftWidth: 4 }}>
            <span className="font-black text-slate-800 text-sm uppercase tracking-widest">{group}</span>
          </div>
          <div className="divide-y divide-slate-50">
            {fields.map(({ key, label, icon, multiline }) => {
              const isEditing = key in editing;
              const isSaved = saved === key;
              const currentVal = s[key] || '';

              return (
                <div key={key} className="px-6 py-4 flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black shrink-0 mt-0.5 text-white" style={{ background: color }}>
                    {typeof icon === 'string' && icon.length <= 2 ? icon : '🔗'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</p>
                    {isEditing ? (
                      <div className="flex flex-col gap-2">
                        {multiline ? (
                          <textarea autoFocus rows={3} value={editing[key] ?? ''} onChange={e => setEditing(prev => ({ ...prev, [key]: e.target.value }))} className="w-full bg-slate-50 border border-[#3bb4ff] rounded-xl px-3 py-2 text-sm font-medium text-slate-800 outline-none ring-1 ring-[#3bb4ff]/30 resize-none" />
                        ) : (
                          <input autoFocus type="text" value={editing[key] ?? ''} onChange={e => setEditing(prev => ({ ...prev, [key]: e.target.value }))} className="w-full bg-slate-50 border border-[#3bb4ff] rounded-xl px-3 py-2 text-sm font-medium text-slate-800 outline-none ring-1 ring-[#3bb4ff]/30" />
                        )}
                        <div className="flex gap-2">
                          <button onClick={() => saveField(key)} disabled={saving} className="px-4 py-1.5 bg-[#0a9905] text-white rounded-lg text-xs font-bold hover:bg-[#01134c] transition-colors disabled:opacity-50">{saving ? 'Saving…' : 'Save'}</button>
                          <button onClick={() => cancelEdit(key)} className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-slate-800 font-semibold text-sm leading-relaxed break-all">
                        {currentVal || <span className="text-slate-400 italic">Not set - click Edit to add</span>}
                      </p>
                    )}
                  </div>
                  {!isEditing && (
                    <button onClick={() => startEdit(key)} className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all mt-0.5 ${isSaved ? 'bg-[#0a9905]/10 text-[#0a9905]' : 'bg-slate-100 text-slate-500 hover:bg-[#3bb4ff] hover:text-white'}`}>
                      {isSaved ? (
                        <><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved!</>
                      ) : (
                        <><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>Edit</>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
