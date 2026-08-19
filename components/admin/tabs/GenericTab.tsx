"use client";
import React, { useState } from 'react';
import { DB, READ_ONLY_TABS, TabKey, TABS } from '../types';
import { FormComponents, AdminFormProvider, formComponents as fc } from '../AdminFormComponents';

// ─── Per-tab form field renderers ───────────────────────────────────────────

type FieldsProps = { fc: FormComponents };

function CareersFields({ fc: { Input, Select, RichTextEditor } }: FieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="Job Title" field="title" />
      <Input label="Department" field="department" />
      <Input label="Location" field="location" />
      <Select label="Workplace Type" field="workplace" options={['Onsite', 'Hybrid', 'Remote']} />
      <Input label="Employment Type" field="type" placeholder="Full-Time, Contract..." />
      <Input label="Salary Range" field="salary" required={false} />
      <div className="col-span-1 md:col-span-2"><RichTextEditor label="Job Description" field="description" /></div>
      <div className="col-span-1 md:col-span-2"><RichTextEditor label="Requirements" field="requirements" /></div>
    </div>
  );
}

function BlogsFields({ fc: { Input, Select, TextArea, ImageUpload, RichTextEditor } }: FieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="Article Title" field="title" />
      <Input label="Author" field="author" />
      <Select label="Category" field="category" options={['Technology', 'Business', 'Innovation', 'Engineering', 'Cloud & AI']} />
      <Input label="Date" field="date" placeholder="Aug 15, 2026" />
      <Input label="Read Time" field="readTime" placeholder="5 min read" required={false} />
      <div className="col-span-1 md:col-span-2"><ImageUpload label="Cover Image" field="image" /></div>
      <div className="col-span-1 md:col-span-2"><TextArea label="Short Excerpt (Description)" field="description" rows={3} /></div>
      <div className="col-span-1 md:col-span-2"><RichTextEditor label="Full Article Content" field="content" /></div>
    </div>
  );
}

function EventsFields({ fc: { Input, Select, TextArea, ImageUpload } }: FieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="Event Title" field="title" />
      <Select label="Category" field="category" options={['Conference', 'Workshop', 'Panel', 'Masterclass', 'Networking', 'Summit', 'Bootcamp', 'Forum', 'Webinar']} />
      <Input label="Date" field="date" />
      <Input label="Time" field="time" required={false} />
      <Input label="Location" field="location" />
      <Select label="Format" field="format" options={['Virtual', 'Physical', 'Hybrid']} required={false} />
      <div className="col-span-1 md:col-span-2"><ImageUpload label="Event Banner Image" field="image" /></div>
      <div className="col-span-1 md:col-span-2"><TextArea label="Event Description" field="description" rows={5} /></div>
    </div>
  );
}

function TrainingsFields({ fc: { Input, Select, ImageUpload, FileUpload, RichTextEditor } }: FieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="Program Title" field="title" />
      <Input label="Instructor/Lead" field="instructor" required={false} />
      <Input label="Duration" field="duration" placeholder="e.g. 4 Weeks" />
      <Select label="Level" field="level" options={['Beginner', 'Intermediate', 'Advanced', 'All Levels', 'Beginner to Advanced']} />
      <Select label="Format" field="format" options={['Onsite', 'Virtual', 'Hybrid', 'Online', 'On-site']} />
      <div className="col-span-1 md:col-span-2"><ImageUpload label="Program Thumbnail Image" field="image" /></div>
      <div className="col-span-1 md:col-span-2"><RichTextEditor label="Program Description (Introduction)" field="description" /></div>
      <h4 className="col-span-1 md:col-span-2 font-bold text-slate-800 border-b border-slate-200 pb-2 mt-4 mb-2">Key Highlights & Details</h4>
      <Input label="Trainer" field="trainer_type" placeholder="e.g. Industry Expert" required={false} />
      <Input label="Years of Experience (Trainer)" field="trainer_experience" placeholder="e.g. 15+ Years" required={false} />
      <Input label="Lab & Lab Facility" field="lab_facility" placeholder="e.g. Yes" required={false} />
      <Input label="Weekly Assessments" field="weekly_assessments" placeholder="e.g. Yes" required={false} />
      <Input label="Certifications Provided" field="certifications_provided" placeholder="e.g. Yes" required={false} />
      <Input label="Placement Assistance" field="placement_assistance" placeholder="e.g. Yes & Job Interview Guarantee Program" required={false} />
      <Input label="Class Size" field="class_size" placeholder="e.g. 15 - 20 students per batch" required={false} />
      <Input label="Hiring Partners" field="hiring_partners" placeholder="e.g. 110 + Hiring Partners" required={false} />
      <Input label="Soft Skill & Interview Prep Sessions" field="soft_skills_sessions" placeholder="e.g. Yes" required={false} />
      <h4 className="col-span-1 md:col-span-2 font-bold text-slate-800 border-b border-slate-200 pb-2 mt-4 mb-2">Curriculum Upload & Details</h4>
      <div className="col-span-1 md:col-span-2 mb-4"><FileUpload label="Upload Curriculum PDF" field="curriculum_pdf" accept="application/pdf" /></div>
      <div className="col-span-1 md:col-span-2 mt-4"><RichTextEditor label="Curriculum Details (Rich Text)" field="curriculum" /></div>
    </div>
  );
}

function TestimonialsFields({ fc: { Input, TextArea, ImageUpload } }: FieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="Client Name" field="name" />
      <Input label="Role" field="role" />
      <Input label="Company" field="company" />
      <Input label="Rating out of 5" field="rating" type="number" required={false} />
      <div className="col-span-1 md:col-span-2"><ImageUpload label="Client Profile Image" field="image" /></div>
      <div className="col-span-1 md:col-span-2"><TextArea label="Testimonial Content" field="content" rows={4} /></div>
    </div>
  );
}

function SuccessStoriesFields({ fc: { Input, TextArea, ImageUpload } }: FieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Input label="Story Title / Client Name" field="title" />
      <Input label="Industry" field="industry" />
      <Input label="Key Metric / Result" field="metric" placeholder="e.g. 40% Growth" />
      <div className="col-span-1 md:col-span-2"><ImageUpload label="Success Story Cover Image" field="image" /></div>
      <div className="col-span-1 md:col-span-2"><TextArea label="The Challenge" field="challenge" rows={3} required={false} /></div>
      <div className="col-span-1 md:col-span-2"><TextArea label="The Result / Description" field="result" rows={4} /></div>
    </div>
  );
}

const FORM_FIELDS_MAP: Record<string, React.FC<FieldsProps>> = {
  careers: CareersFields,
  blogs: BlogsFields,
  events: EventsFields,
  trainings: TrainingsFields,
  testimonials: TestimonialsFields,
  success_stories: SuccessStoriesFields,
};

// ─── Generic Tab ─────────────────────────────────────────────────────────────

type Props = {
  tabKey: TabKey;
  db: DB;
  onSave: (updatedDb: DB) => Promise<void>;
};

export default function GenericTab({ tabKey, db, onSave }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [uploading, setUploading] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'alphabetical'>('newest');
  const [filter1, setFilter1] = useState('All');
  const [filter2, setFilter2] = useState('All');

  const isReadOnly = READ_ONLY_TABS.includes(tabKey);
  const records: any[] = db[tabKey] || [];
  const displayTitle = TABS.find(t => t.key === tabKey)?.label || (tabKey as string).replace(/_/g, ' ');

  const filter1Field = React.useMemo(() => {
    if (records.some((r: any) => r.category)) return 'category';
    if (records.some((r: any) => r.department)) return 'department';
    if (records.some((r: any) => r.industry)) return 'industry';
    if (records.some((r: any) => r.eventTitle)) return 'eventTitle';
    if (records.some((r: any) => r.programTitle)) return 'programTitle';
    if (records.some((r: any) => r.rating)) return 'rating';
    return null;
  }, [records]);

  const filter2Field = React.useMemo(() => {
    if (records.some((r: any) => r.format)) return 'format';
    if (records.some((r: any) => r.workplace)) return 'workplace';
    if (records.some((r: any) => r.level)) return 'level';
    if (records.some((r: any) => r.type)) return 'type';
    return null;
  }, [records]);

  const uniqueFilter1 = React.useMemo(() => {
    return filter1Field ? Array.from(new Set(records.map((r: any) => String(r[filter1Field])).filter(Boolean))) : [];
  }, [records, filter1Field]);

  const uniqueFilter2 = React.useMemo(() => {
    return filter2Field ? Array.from(new Set(records.map((r: any) => String(r[filter2Field])).filter(Boolean))) : [];
  }, [records, filter2Field]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const form = new FormData();
    form.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (data.url) setFormData((prev: any) => ({ ...prev, [fieldName]: data.url }));
    } catch (err) { console.error('Upload failed', err); }
    setUploading(false);
  };

  const FieldsComponent = FORM_FIELDS_MAP[tabKey as string];

  const handleEdit = (item: any) => { setFormData(item); setCurrentId(item.id); setIsEditing(true); };
  const handleCreate = () => { setFormData({}); setCurrentId(Date.now().toString()); setIsEditing(true); };
  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    const updated = records.filter((r: any) => r.id !== id);
    onSave({ ...db, [tabKey]: updated });
  };
  const handleFeatureBlog = (id: string) => {
    const updated = (db.blogs || []).map((b: any) => ({ ...b, featured: b.id === id ? 'Yes' : 'No' }));
    onSave({ ...db, blogs: updated });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (records.find((r: any) => r.id === currentId)) {
      updated = records.map((r: any) => r.id === currentId ? { ...formData, id: currentId } : r);
    } else {
      updated = [...records, { ...formData, id: currentId }];
    }
    onSave({ ...db, [tabKey]: updated }).then(() => { setIsEditing(false); setFormData({}); setCurrentId(null); });
  };

  const tabKeyStr = String(tabKey);
  const handlePrintPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    let tableRows = '';
    records.forEach((item: any, i: number) => {
      tableRows += `<tr><td style="padding:12px;border:1px solid #ddd">${i+1}</td><td style="padding:12px;border:1px solid #ddd">${item.name||'N/A'}</td><td style="padding:12px;border:1px solid #ddd">${item.email||'N/A'}</td><td style="padding:12px;border:1px solid #ddd">${item.phone||'N/A'}</td><td style="padding:12px;border:1px solid #ddd">${item.company||'N/A'}</td><td style="padding:12px;border:1px solid #ddd">${item.eventTitle||item.programTitle||'N/A'}</td></tr>`;
    });
    printWindow.document.write(`<html><head><title>${displayTitle} Report</title><style>body{font-family:Arial,sans-serif;padding:40px}table{width:100%;border-collapse:collapse}th{background:#01134c;color:white;padding:14px}tr:nth-child(even){background:#f9f9f9}</style></head><body><h1>MQGen - ${displayTitle.toUpperCase()}</h1><p>Generated: ${new Date().toLocaleString()}</p><table><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Company</th><th>Program/Event</th></tr></thead><tbody>${tableRows}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`);
    printWindow.document.close();
  };

  const filteredRecords = records
    .filter((item: any) => {
      // Text Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const searchableStr = `${item.title || ''} ${item.name || ''} ${item.department || ''} ${item.category || ''} ${item.company || ''} ${item.email || ''} ${item.eventTitle || ''} ${item.programTitle || ''}`.toLowerCase();
        if (!searchableStr.includes(q)) return false;
      }
      
      // Dynamic Filters
      if (filter1Field && filter1 !== 'All') {
        if (String(item[filter1Field]) !== filter1) return false;
      }
      if (filter2Field && filter2 !== 'All') {
        if (String(item[filter2Field]) !== filter2) return false;
      }

      return true;
    })
    .sort((a: any, b: any) => {
      if (sortBy === 'alphabetical') {
        const aName = (a.title || a.name || '').toLowerCase();
        const bName = (b.title || b.name || '').toLowerCase();
        return aName.localeCompare(bName);
      }
      
      const numA = Number(a.id) || 0;
      const numB = Number(b.id) || 0;
      
      if (sortBy === 'oldest') {
        return numA - numB;
      }
      
      // 'newest'
      return numB - numA;
    });

  if (isEditing && FieldsComponent) {
    return (
      <div className="bg-white p-6 sm:p-10 lg:p-14 rounded-[2rem] shadow-2xl border border-slate-100 animate-[fade-in-up_0.4s_ease-out_forwards] w-full overflow-hidden">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
          <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-[#01134c] transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">
            {records.find((r: any) => r.id === currentId) ? 'Edit Record' : 'Create New Record'}
          </h3>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <AdminFormProvider formData={formData} setFormData={setFormData} handleFileUpload={handleFileUpload} uploading={uploading}>
            <FieldsComponent fc={fc} />
          </AdminFormProvider>
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-slate-100">
            <button type="submit" disabled={uploading} className="bg-[#01134c] disabled:opacity-50 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-4xl font-black uppercase tracking-widest text-sm hover:bg-[#3bb4ff] transition-all shadow-xl hover:-translate-y-1 text-center w-full sm:w-auto">
              {uploading ? 'Processing...' : 'Save & Publish'}
            </button>
            <button type="button" onClick={() => setIsEditing(false)} className="bg-slate-100 text-slate-600 px-8 py-4 sm:px-10 sm:py-5 rounded-4xl font-black uppercase tracking-widest text-sm hover:bg-slate-200 transition-colors text-center w-full sm:w-auto">
              Discard Changes
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Action bar */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl md:text-2xl font-black text-[#01134c] tracking-tight">{displayTitle}</h3>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage, edit, and publish content dynamically.</p>
        </div>
        <div className="flex gap-3">
          {!isReadOnly && (
            <button onClick={handleCreate} className="bg-[#0a9905] text-white px-4 py-2 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#01134c] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              + Add New Entry
            </button>
          )}
          {isReadOnly && (
            <button onClick={handlePrintPDF} className="bg-[#01134c] text-white px-6 py-3 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#3bb4ff] transition-all shadow-xl flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Download PDF
            </button>
          )}
        </div>
      </div>

      {/* Search & Filter Bar */}
      {records.length > 0 && (
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm items-center z-10 relative">
          <div className="relative flex-1 min-w-[200px] w-full">
            <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input
              type="text"
              placeholder="Search by title, name, category, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto shrink-0 relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full sm:w-48 bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="alphabetical">Sort: A-Z</option>
            </select>
            <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
          
          {filter1Field && uniqueFilter1.length > 0 && (
            <div className="flex gap-2 w-full sm:w-auto shrink-0 relative">
              <select
                value={filter1}
                onChange={(e) => setFilter1(e.target.value)}
                className="w-full sm:w-48 bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all capitalize"
              >
                <option value="All">All {filter1Field.replace(/([A-Z])/g, ' $1').toLowerCase()}s</option>
                {uniqueFilter1.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          )}

          {filter2Field && uniqueFilter2.length > 0 && (
            <div className="flex gap-2 w-full sm:w-auto shrink-0 relative">
              <select
                value={filter2}
                onChange={(e) => setFilter2(e.target.value)}
                className="w-full sm:w-48 bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-sm font-bold text-slate-700 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] appearance-none cursor-pointer transition-all capitalize"
              >
                <option value="All">All {filter2Field.replace(/([A-Z])/g, ' $1').toLowerCase()}s</option>
                {uniqueFilter2.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          )}
        </div>
      )}

      {/* Records grid */}
      <div className={`grid ${tabKey === 'blogs' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'grid-cols-1 gap-4'}`}>
        {filteredRecords.map((item: any) => (
          <div key={item.id} className={`bg-white rounded-[2rem] shadow-sm border border-slate-200 group hover:border-[#3bb4ff] hover:shadow-xl transition-all duration-300 relative ${tabKey === 'blogs' ? 'p-8 flex flex-col' : 'p-4 sm:p-6 pb-20 sm:pb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6'}`}>
            {item.image && (
              <div className={`rounded-xl overflow-hidden bg-slate-100 shrink-0 ${tabKey === 'blogs' ? 'w-full h-40 mb-6' : 'w-20 h-20 sm:w-24 sm:h-24 mb-4 sm:mb-0'}`}>
                <img src={item.image} alt="Cover" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
            )}
            <div className="flex-1 flex flex-col justify-center min-w-0 w-full">
              {tabKey === 'blogs' && item.featured === 'Yes' && (
                <span className="inline-block px-3 py-1 bg-[#f1c307] text-[#01134c] rounded-full text-[10px] font-black uppercase tracking-widest mb-3 self-start">🌟 Featured</span>
              )}
              <h4 className={`font-black text-[#01134c] leading-tight ${tabKey === 'blogs' ? 'text-2xl mb-2 line-clamp-2' : 'text-lg md:text-xl truncate mb-1'}`}>
                {item.title || item.name}
              </h4>
              {(item.eventTitle || item.programTitle) && (
                <p className="text-xs font-bold uppercase tracking-widest text-[#f1c307] mb-1 truncate">For: {item.eventTitle || item.programTitle}</p>
              )}
              <p className={`text-slate-500 font-medium ${tabKey === 'blogs' ? 'mb-2 line-clamp-2' : 'truncate text-sm md:text-base'}`}>
                {item.department || item.category || item.role || item.location || item.duration || item.result || item.content || item.email}
              </p>
              {(item.phone || item.company) && (
                <div className={`flex flex-wrap gap-x-4 gap-y-1 text-slate-400 text-xs font-semibold ${tabKey === 'blogs' ? 'mt-auto mb-6' : 'mt-1'}`}>
                  {item.phone && <span>📞 {item.phone}</span>}
                  {item.company && <span>🏢 {item.company}</span>}
                </div>
              )}
              {(item.topic || item.preferred_date || item.details || item.message) && (
                <div className="mt-2 space-y-1">
                  {item.preferred_date && (
                    <p className="text-xs text-slate-500"><span className="font-medium text-slate-600">Preferred Date:</span> {item.preferred_date}</p>
                  )}
                  {item.topic && (
                    <p className="text-xs text-slate-500"><span className="font-medium text-slate-600">Topic:</span> {item.topic}</p>
                  )}
                  {item.details && (
                    <p className="text-xs text-slate-500 line-clamp-2"><span className="font-medium text-slate-600">Details:</span> {item.details}</p>
                  )}
                  {item.message && (
                    <p className="text-xs text-slate-500 line-clamp-2"><span className="font-medium text-slate-600">Message:</span> {item.message}</p>
                  )}
                </div>
              )}
            </div>
            <div className={`flex shrink-0 ${tabKey === 'blogs' ? 'flex-col gap-2 mt-auto pt-6 border-t border-slate-100 w-full' : 'absolute sm:static bottom-4 right-4 sm:bottom-auto sm:right-auto flex-row gap-2 mt-4 sm:mt-0 w-auto items-center'}`}>
              {tabKey === 'blogs' && item.featured !== 'Yes' && (
                <button onClick={() => handleFeatureBlog(item.id)} className="w-full flex items-center justify-center gap-2 py-3 bg-[#f1c307]/10 text-[#a38404] rounded-full text-xs font-bold uppercase hover:bg-[#f1c307] hover:text-[#01134c] transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                  Make Featured
                </button>
              )}
              <div className="flex gap-2 w-full">
                {!isReadOnly && (
                  <button onClick={() => handleEdit(item)} className={`flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-[#3bb4ff]/10 text-[#3bb4ff] rounded-full text-[10px] sm:text-xs font-bold uppercase hover:bg-[#3bb4ff] hover:text-white transition-all shadow-sm ${tabKey === 'blogs' ? 'flex-1' : ''}`}>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    Edit
                  </button>
                )}
                <button onClick={() => handleDelete(item.id)} className={`flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-red-50 text-red-600 rounded-full text-[10px] sm:text-xs font-bold uppercase hover:bg-red-600 hover:text-white transition-all shadow-sm ${tabKey === 'blogs' ? 'flex-1' : ''}`}>
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {records.length === 0 && (
          <div className="col-span-full bg-white p-16 rounded-[2rem] border border-slate-200 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No Records Found</h3>
            <p className="text-slate-500 font-medium mb-8">Your database for {displayTitle} is currently empty.</p>
            {!isReadOnly && (
              <button onClick={handleCreate} className="bg-[#01134c] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#3bb4ff] transition-all">
                Create the First Entry
              </button>
            )}
          </div>
        )}

        {records.length > 0 && filteredRecords.length === 0 && (
          <div className="col-span-full bg-white p-16 rounded-[2rem] border border-slate-200 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No Matches Found</h3>
            <p className="text-slate-500 font-medium mb-8">We couldn't find anything matching "{searchQuery}" in {displayTitle}.</p>
            <button onClick={() => setSearchQuery('')} className="bg-slate-100 text-slate-600 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-slate-200 transition-all">
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
