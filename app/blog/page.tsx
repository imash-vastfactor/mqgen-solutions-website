"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export default function BlogPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    fetch('/api/db')
      .then(res => res.json())
      .then(data => setBlogs(data.blogs || []));
  }, []);

  const categories = ['All', ...Array.from(new Set(blogs.map(b => b.category).filter(Boolean)))];

  const featuredPost = blogs.find(b => b.featured === 'Yes') || (blogs.length > 0 ? blogs[0] : null);
  const featuredPostId = featuredPost?.id;

  const filteredBlogs = selectedCategory === 'All' ? blogs : blogs.filter(b => b.category === selectedCategory);
  const recentPosts = filteredBlogs.filter(post => post.id !== featuredPostId);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-24 overflow-hidden flex items-center h-[70vh] min-h-[430px]">
        <div className="absolute inset-0 z-0 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2000" 
            alt="Blog Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8 relative z-10 w-full">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 animate-[fade-in-up_0.4s_ease-out_forwards]">
              <span className="text-white">Insights & </span><br className="hidden md:block" />
              <span className="text-[#3bb4ff]">Engineering.</span>
            </h1>
            <p className="text-xl text-blue-100 font-medium max-w-xl animate-[fade-in-up_0.6s_ease-out_forwards]">
              Deep dives, tutorials, and perspectives from our global engineering teams.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12 px-6 sm:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto">
            <a href={`/blog/${featuredPost.id}`} target="_blank" rel="noopener noreferrer" className="group relative bg-[#01134c] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row cursor-pointer h-auto lg:h-[500px] hover:shadow-[#01134c]/30 transition-shadow duration-500">
              
              {/* Image Half */}
              <div className="w-full lg:w-1/2 relative h-64 lg:h-full overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt="Featured" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
              </div>
              
              {/* Content Half */}
              <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#3bb4ff] rounded-full blur-[100px] opacity-20 pointer-events-none" />
                
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-[#f1c307] text-[#01134c] rounded-full text-xs font-black uppercase tracking-widest">
                    Featured
                  </span>
                  <span className="text-blue-200 text-sm font-medium">{featuredPost.category}</span>
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-4 group-hover:text-[#3bb4ff] transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-blue-100/80 font-medium text-lg mb-8 line-clamp-3">
                  {featuredPost.description}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-blue-200 mt-auto">
                  <span>{featuredPost.date}</span>
                  <span className="w-1 h-1 rounded-full bg-blue-500" />
                  <span>{featuredPost.readTime || '5 min read'}</span>
                  {featuredPost.author && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-blue-500" />
                      <span>By {featuredPost.author}</span>
                    </>
                  )}
                </div>
              </div>

            </a>
          </div>
        </section>
      )}

      {/* Category Pills */}
      <section className="px-6 sm:px-12 lg:px-24 mb-12 mt-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {categories.map((cat: any) => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all shadow-sm
                ${selectedCategory === cat ? 'bg-[#01134c] text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Recent Posts Grid */}
      <section className="py-12 px-6 sm:px-12 lg:px-24 mb-24 relative z-20 overflow-hidden">
        {/* Abstract Background SVGs */}
        <div className="absolute top-[20%] -right-48 w-[700px] h-[700px] text-[#0a9905]/5 pointer-events-none -z-10">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_100s_linear_infinite]">
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
          </svg>
        </div>
        <div className="absolute bottom-[20%] -left-48 w-[600px] h-[600px] text-[#3bb4ff]/5 pointer-events-none -z-10">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[spin_130s_linear_infinite_reverse]">
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="5 15" />
            <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h3 className="text-2xl font-black text-slate-900 mb-8">Recent Articles</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <a key={post.id} href={`/blog/${post.id}`} target="_blank" rel="noopener noreferrer" className="group cursor-pointer block">
                <div className="w-full h-64 rounded-3xl overflow-hidden mb-6 shadow-lg relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-900 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-[#3bb4ff] transition-colors leading-tight">
                  {post.title}
                </h4>
                <div className="flex items-center gap-3 text-sm text-slate-500 font-medium mb-3">
                  <span>{post.date}</span>
                  {post.author && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>By {post.author}</span>
                    </>
                  )}
                </div>
                <div className="text-slate-600 font-medium line-clamp-2" dangerouslySetInnerHTML={{ __html: post.description || post.content || '' }} />
              </a>
            ))}
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
}
