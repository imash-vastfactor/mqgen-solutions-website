"use client";
import React, { createContext, useContext } from 'react';

const AdminFormContext = createContext<any>(null);

export const AdminFormProvider = ({ formData, setFormData, handleFileUpload, uploading, children }: any) => (
  <AdminFormContext.Provider value={{ formData, setFormData, handleFileUpload, uploading }}>
    {children}
  </AdminFormContext.Provider>
);

export type FormComponents = {
  Input: React.FC<any>;
  TextArea: React.FC<any>;
  Select: React.FC<any>;
  ImageUpload: React.FC<any>;
  FileUpload: React.FC<any>;
  RichTextEditor: React.FC<any>;
};

const Input = ({ label, field, type = "text", placeholder = "", required = true }: any) => {
  const { formData, setFormData } = useContext(AdminFormContext);
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
      <input
        type={type}
        value={formData[field] || ''}
        onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        placeholder={placeholder}
        required={required}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all font-medium text-slate-900"
      />
    </div>
  );
};

const TextArea = ({ label, field, placeholder = "", required = true, rows = 5 }: any) => {
  const { formData, setFormData } = useContext(AdminFormContext);
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
      <textarea
        value={formData[field] || ''}
        onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all font-medium text-slate-900 resize-y leading-relaxed"
      />
    </div>
  );
};

const ImageUpload = ({ label, field }: any) => {
  const { formData, handleFileUpload, uploading } = useContext(AdminFormContext);
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
      <label className={`relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${formData[field] ? 'border-[#3bb4ff] bg-[#3bb4ff]/5' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-[#3bb4ff]'}`}>
        {formData[field] ? (
          <div className="absolute inset-0 p-2">
            <img src={formData[field]} alt="Preview" className="w-full h-full object-contain rounded-xl" />
            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center rounded-xl transition-opacity">
              <span className="text-white font-bold text-sm bg-black/50 px-4 py-2 rounded-lg">Change Image</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-500">
            {uploading ? (
              <span className="font-bold text-[#3bb4ff] animate-pulse">Uploading...</span>
            ) : (
              <>
                <svg className="w-10 h-10 mb-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                <p className="mb-2 text-sm font-semibold">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-400">SVG, PNG, JPG or GIF</p>
              </>
            )}
          </div>
        )}
        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, field)} disabled={uploading} />
      </label>
    </div>
  );
};

const FileUpload = ({ label, field, accept = "image/*" }: any) => {
  const { formData, handleFileUpload, uploading } = useContext(AdminFormContext);
  const isPdf = formData[field] && formData[field].startsWith('data:application/pdf');
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
      <label className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${formData[field] ? 'border-[#3bb4ff] bg-[#3bb4ff]/5' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-[#3bb4ff]'}`}>
        {formData[field] ? (
          <div className="absolute inset-0 p-4 flex flex-col items-center justify-center text-center">
            {isPdf ? (
              <svg className="w-10 h-10 text-red-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            ) : (
              <svg className="w-10 h-10 text-green-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            )}
            <span className="text-sm font-bold text-slate-700 truncate w-full px-4">File Uploaded Successfully</span>
            <span className="text-xs text-[#3bb4ff] font-semibold mt-1">Click to replace file</span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-500">
            {uploading ? (
              <span className="font-bold text-[#3bb4ff] animate-pulse">Uploading...</span>
            ) : (
              <>
                <svg className="w-8 h-8 mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                <p className="text-sm font-semibold">Click to upload document</p>
                <p className="text-xs text-slate-400 mt-1">{accept === "application/pdf" ? "PDF format only" : "Any file format"}</p>
              </>
            )}
          </div>
        )}
        <input type="file" className="hidden" accept={accept} onChange={(e) => handleFileUpload(e, field)} disabled={uploading} />
      </label>
    </div>
  );
};

const Select = ({ label, field, options, required = true }: any) => {
  const { formData, setFormData } = useContext(AdminFormContext);
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
      <select
        value={formData[field] || ''}
        onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        required={required}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all font-medium text-slate-900 appearance-none"
      >
        <option value="" disabled>Select an option</option>
        {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
};

const RichTextEditor = ({ label, field }: any) => {
  const { formData, setFormData } = useContext(AdminFormContext);
  const handleCommand = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
  };
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white focus-within:border-[#3bb4ff] focus-within:ring-1 focus-within:ring-[#3bb4ff] transition-all">
        <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border-b border-slate-200">
          <button type="button" onClick={() => handleCommand('bold')} className="p-2 hover:bg-slate-200 rounded font-serif font-bold text-slate-700 w-8 h-8 flex items-center justify-center" title="Bold">B</button>
          <button type="button" onClick={() => handleCommand('italic')} className="p-2 hover:bg-slate-200 rounded font-serif italic text-slate-700 w-8 h-8 flex items-center justify-center" title="Italic">I</button>
          <button type="button" onClick={() => handleCommand('underline')} className="p-2 hover:bg-slate-200 rounded font-serif underline text-slate-700 w-8 h-8 flex items-center justify-center" title="Underline">U</button>
          <div className="w-px h-6 bg-slate-300 mx-1" />
          <button type="button" onClick={() => handleCommand('formatBlock', 'H1')} className="p-2 hover:bg-slate-200 rounded font-bold text-slate-700 h-8 flex items-center justify-center text-xs" title="Heading 1">H1</button>
          <button type="button" onClick={() => handleCommand('formatBlock', 'H2')} className="p-2 hover:bg-slate-200 rounded font-bold text-slate-700 h-8 flex items-center justify-center text-xs" title="Heading 2">H2</button>
          <button type="button" onClick={() => handleCommand('formatBlock', 'P')} className="p-2 hover:bg-slate-200 rounded text-slate-700 h-8 flex items-center justify-center text-xs" title="Paragraph">P</button>
          <div className="w-px h-6 bg-slate-300 mx-1" />
          <button type="button" onClick={() => handleCommand('insertUnorderedList')} className="p-2 hover:bg-slate-200 rounded text-slate-700 h-8 flex items-center justify-center text-xs" title="Bullet List">• List</button>
          <button type="button" onClick={() => handleCommand('insertOrderedList')} className="p-2 hover:bg-slate-200 rounded text-slate-700 h-8 flex items-center justify-center text-xs" title="Number List">1. List</button>
        </div>
        <div
          className="w-full min-h-[250px] p-4 text-slate-900 outline-none prose max-w-none"
          contentEditable
          onBlur={(e) => setFormData({ ...formData, [field]: e.currentTarget.innerHTML })}
          dangerouslySetInnerHTML={{ __html: formData[field] || '' }}
        />
      </div>
    </div>
  );
};

export const formComponents: FormComponents = { Input, TextArea, Select, ImageUpload, FileUpload, RichTextEditor };
