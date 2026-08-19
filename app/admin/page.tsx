"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { DB, TABS, TabKey } from '@/components/admin/types';
import GenericTab from '@/components/admin/tabs/GenericTab';
import ContactSettingsTab from '@/components/admin/tabs/ContactSettingsTab';
import FooterSettingsTab from '@/components/admin/tabs/FooterSettingsTab';
import NavbarSettingsTab from '@/components/admin/tabs/NavbarSettingsTab';
import AdminUsersTab from '@/components/admin/tabs/AdminUsersTab';

export default function AdminDashboard() {
  const [db, setDb] = useState<DB | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('careers');
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => { setDb(data); setLoading(false); });
  }, []);

  const handleSave = async (updatedDb: DB) => {
    await fetch('/api/db', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedDb),
    });
    setDb(updatedDb);
  };

  if (loading || !db) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-[#01134c] font-black text-2xl">
        Initializing Workspace...
      </div>
    );
  }

  // Group tabs for sidebar sections
  const grouped = TABS.reduce<Record<string, typeof TABS>>((acc, tab) => {
    const g = tab.group || 'Other';
    if (!acc[g]) acc[g] = [];
    acc[g].push(tab);
    return acc;
  }, {});

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 font-sans overflow-hidden selection:bg-[#f1c307] selection:text-[#01134c]">

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 w-72 bg-[#01134c] text-white flex flex-col shadow-2xl z-50 shrink-0`}>
        <div className="p-0 md:p-2 md:pb-4 border-b border-white/10 flex items-center justify-between md:justify-center shrink-0">
          <Link href="/">
            <img src="/logo/logo.svg" alt="MQGen Logo" className="h-10 md:h-16 w-auto object-contain" />
          </Link>
          <button className="md:hidden text-white/70 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 flex flex-col overflow-y-auto py-2 md:py-6 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb:hover]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full">
          {Object.entries(grouped).map(([group, groupTabs]) => (
            <div key={group}>
              <p className="px-6 md:px-8 pt-5 pb-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-300/60">{group}</p>
              {groupTabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key); setIsMobileMenuOpen(false); }}
                  className={`whitespace-nowrap w-full text-left px-6 py-3 md:px-8 md:py-3.5 transition-all duration-300 font-bold border-l-4 text-sm ${activeTab === tab.key ? 'bg-[#3bb4ff]/20 border-[#3bb4ff] text-white' : 'border-transparent text-blue-200 hover:bg-white/5 hover:text-white'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden w-full">

        {/* Top Header */}
        <header className="h-auto md:h-20 bg-[#01134c] md:bg-white border-b border-white/10 md:border-slate-200 px-6 py-4 md:px-8 flex flex-row items-center justify-between gap-4 shrink-0 z-20 shadow-xl md:shadow-none">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(true)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="hidden md:block">
              <p className="text-lg font-bold text-slate-900 leading-tight">Hello, Admin User!</p>
              <p className="text-xs text-[#3bb4ff] font-medium uppercase tracking-widest mt-1">Have a great day.</p>
            </div>
            <div className="md:hidden font-black text-white text-xl tracking-tighter">MQGen Admin</div>
          </div>
          <Link href="/login" className="flex items-center justify-center gap-2 px-4 py-2 md:px-6 md:py-2.5 bg-white/10 md:bg-slate-100 text-white md:text-slate-600 hover:bg-red-500 hover:text-white md:hover:bg-red-500 md:hover:text-white rounded-full transition-all font-bold uppercase tracking-widest text-xs shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            <span className="hidden sm:inline">Logout</span>
          </Link>
        </header>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-6 md:p-8 lg:px-16 lg:pb-16">
            {activeTab === 'admin_users' ? (
              <AdminUsersTab db={db} onSave={handleSave} />
            ) : activeTab === 'contact_settings' ? (
              <ContactSettingsTab db={db} onSave={handleSave} />
            ) : activeTab === 'footer_settings' ? (
              <FooterSettingsTab db={db} onSave={handleSave} />
            ) : activeTab === 'navbar_settings' ? (
              <NavbarSettingsTab db={db} onSave={handleSave} />
            ) : (
              <GenericTab key={activeTab} tabKey={activeTab} db={db} onSave={handleSave} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
