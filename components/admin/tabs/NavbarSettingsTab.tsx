"use client";
import React, { useState } from 'react';
import { DB } from '../types';

type Props = { db: DB; onSave: (updatedDb: DB) => Promise<void> };

type NavLink = {
  id: string;
  name: string;
  path: string;
  isDropdown?: boolean;
};

const DEFAULT_LINKS: NavLink[] = [
  { id: '1', name: "Home", path: "/" },
  { id: '2', name: "Capabilities", path: "/capabilities" },
  { id: '3', name: "Services", path: "/services" },
  { id: '4', name: "Industries", path: "/industries" },
  { id: '5', name: "Events", path: "/events" },
  { id: '6', name: "Courses", path: "/courses", isDropdown: true },
  { id: '7', name: "Careers", path: "/careers" },
  { id: '8', name: "Blog", path: "/blog" },
  { id: '9', name: "About Us", path: "/about-us" },
  { id: '10', name: "Contact", path: "/contact" },
];

export default function NavbarSettingsTab({ db, onSave }: Props) {
  // If navbar_settings is empty, use DEFAULT_LINKS
  const [links, setLinks] = useState<NavLink[]>(
    db.navbar_settings && db.navbar_settings.length > 0 
      ? db.navbar_settings 
      : DEFAULT_LINKS
  );
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<NavLink>>({});

  const handleSaveAll = async (newLinks: NavLink[]) => {
    setSaving(true);
    await onSave({ ...db, navbar_settings: newLinks });
    setLinks(newLinks);
    setSaving(false);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newLinks = [...links];
    [newLinks[index - 1], newLinks[index]] = [newLinks[index], newLinks[index - 1]];
    handleSaveAll(newLinks);
  };

  const moveDown = (index: number) => {
    if (index === links.length - 1) return;
    const newLinks = [...links];
    [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
    handleSaveAll(newLinks);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to remove this link?")) return;
    const newLinks = links.filter(l => l.id !== id);
    handleSaveAll(newLinks);
  };

  const handleEdit = (link: NavLink) => {
    setEditingId(link.id);
    setEditForm({ ...link });
  };

  const handleAdd = () => {
    setEditingId('new');
    setEditForm({ id: Date.now().toString(), name: '', path: '/', isDropdown: false });
  };

  const saveEdit = () => {
    if (!editForm.name || !editForm.path) return alert("Name and Path are required.");
    let newLinks = [...links];
    if (editingId === 'new') {
      newLinks.push(editForm as NavLink);
    } else {
      newLinks = newLinks.map(l => l.id === editingId ? (editForm as NavLink) : l);
    }
    handleSaveAll(newLinks);
    setEditingId(null);
    setEditForm({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  return (
    <div className="flex flex-col gap-6 animate-[fade-in-up_0.4s_ease-out_forwards]">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h3 className="text-xl md:text-2xl font-black text-[#01134c] tracking-tight">Navbar Settings</h3>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage and reorder the navigation links shown in the top bar.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#0a9905] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#f1c307] hover:text-[#01134c] transition-all shadow-md"
        >
          + Add New Link
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6">
        <div className="flex flex-col gap-3">
          {links.map((link, idx) => (
            <div key={link.id} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl p-4 hover:border-[#3bb4ff] transition-colors">
              {editingId === link.id ? (
                <div className="flex-1 flex flex-col md:flex-row gap-4 items-center">
                  <input 
                    type="text" 
                    value={editForm.name || ''} 
                    onChange={e => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Link Name"
                    className="flex-1 bg-white border border-[#3bb4ff] rounded-lg px-3 py-2 text-sm font-medium outline-none ring-1 ring-[#3bb4ff]/30 w-full"
                  />
                  <input 
                    type="text" 
                    value={editForm.path || ''} 
                    onChange={e => setEditForm(prev => ({ ...prev, path: e.target.value }))}
                    placeholder="Path (e.g. /about)"
                    className="flex-1 bg-white border border-[#3bb4ff] rounded-lg px-3 py-2 text-sm font-medium outline-none ring-1 ring-[#3bb4ff]/30 w-full"
                  />
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 whitespace-nowrap">
                    <input 
                      type="checkbox" 
                      checked={!!editForm.isDropdown}
                      onChange={e => setEditForm(prev => ({ ...prev, isDropdown: e.target.checked }))}
                      className="rounded text-[#3bb4ff] focus:ring-[#3bb4ff]"
                    />
                    Is Dropdown?
                  </label>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button onClick={saveEdit} disabled={saving} className="flex-1 px-4 py-2 bg-[#0a9905] text-white rounded-lg text-xs font-bold hover:bg-[#01134c] transition-colors">Save</button>
                    <button onClick={cancelEdit} className="flex-1 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-300 transition-colors">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex flex-col gap-1">
                      <button onClick={() => moveUp(idx)} disabled={idx === 0} className={`p-1 rounded ${idx === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-200 hover:text-[#01134c]'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                      </button>
                      <button onClick={() => moveDown(idx)} disabled={idx === links.length - 1} className={`p-1 rounded ${idx === links.length - 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-200 hover:text-[#01134c]'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </button>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-lg">{link.name}</span>
                        {link.isDropdown && <span className="px-2 py-0.5 bg-[#f1c307]/20 text-[#a38404] text-[10px] font-black uppercase tracking-widest rounded-full">Dropdown</span>}
                      </div>
                      <span className="text-sm text-slate-500 font-medium">{link.path}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleEdit(link)} className="p-2 text-[#3bb4ff] bg-[#3bb4ff]/10 hover:bg-[#3bb4ff] hover:text-white rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button onClick={() => handleDelete(link.id)} className="p-2 text-red-500 bg-red-50 hover:bg-red-500 hover:text-white rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}

          {/* New form if active */}
          {editingId === 'new' && (
            <div className="flex flex-col md:flex-row gap-4 items-center bg-[#3bb4ff]/5 border border-[#3bb4ff]/30 rounded-xl p-4">
              <input 
                type="text" 
                value={editForm.name || ''} 
                onChange={e => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Link Name (e.g. Portfolio)"
                className="flex-1 bg-white border border-[#3bb4ff] rounded-lg px-3 py-2 text-sm font-medium outline-none ring-1 ring-[#3bb4ff]/30 w-full"
              />
              <input 
                type="text" 
                value={editForm.path || ''} 
                onChange={e => setEditForm(prev => ({ ...prev, path: e.target.value }))}
                placeholder="Path (e.g. /portfolio)"
                className="flex-1 bg-white border border-[#3bb4ff] rounded-lg px-3 py-2 text-sm font-medium outline-none ring-1 ring-[#3bb4ff]/30 w-full"
              />
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 whitespace-nowrap">
                <input 
                  type="checkbox" 
                  checked={!!editForm.isDropdown}
                  onChange={e => setEditForm(prev => ({ ...prev, isDropdown: e.target.checked }))}
                  className="rounded text-[#3bb4ff] focus:ring-[#3bb4ff]"
                />
                Is Dropdown?
              </label>
              <div className="flex gap-2 w-full md:w-auto">
                <button onClick={saveEdit} disabled={saving} className="flex-1 px-4 py-2 bg-[#0a9905] text-white rounded-lg text-xs font-bold hover:bg-[#01134c] transition-colors">Add</button>
                <button onClick={cancelEdit} className="flex-1 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-300 transition-colors">Cancel</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
