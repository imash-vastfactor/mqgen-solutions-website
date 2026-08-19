"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { ArrowLeft, Calendar, Clock, User, Share2 } from 'lucide-react';
import Link from 'next/link';

export default function BlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState<any[]>([]);

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    const title = post?.title || 'Check out this article';
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          url: url
        });
      } catch (err) {
        console.log("Share cancelled or failed", err);
      }
    } else {
      navigator.clipboard.writeText(url).then(() => {
        alert('Link copied to clipboard!');
      });
    }
  };

  useEffect(() => {
    if (!id) return;
    
    fetch('/api/db')
      .then(res => res.json())
      .then(data => {
        const blogs = data.blogs || [];
        const foundPost = blogs.find((b: any) => b.id === id);
        setPost(foundPost);
        
        if (foundPost) {
          // Find related posts in the same category, excluding current post
          const related = blogs
            .filter((b: any) => b.category === foundPost.category && b.id !== id)
            .slice(0, 3);
          
          // If not enough related posts in same category, just get latest ones
          if (related.length < 3) {
            const extra = blogs
              .filter((b: any) => b.id !== id && !related.find((r: any) => r.id === b.id))
              .slice(0, 3 - related.length);
            setRelatedPosts([...related, ...extra]);
          } else {
            setRelatedPosts(related);
          }
        }
        
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load blog post", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <main className="flex-grow flex items-center justify-center pt-32">
          <div className="w-12 h-12 border-4 border-[#3bb4ff] border-t-transparent rounded-full animate-spin"></div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center pt-32 px-6">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Post Not Found</h1>
          <p className="text-slate-600 mb-8">The article you are looking for does not exist or has been removed.</p>
          <button 
            onClick={() => router.push('/blog')}
            className="flex items-center gap-2 px-6 py-3 bg-[#01134c] text-white rounded-full font-bold hover:bg-[#01134c]/90 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Blog
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-[#3bb4ff]/30">
      <Navbar />
      
      <main className="flex flex-1 w-full flex-col p-0">
        
        {/* Service Hero */}
        <section className="relative w-full h-[70vh] min-h-[450px] flex items-end pb-12 pt-32 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-black">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover opacity-50"
            />
          </div>

          <div className="relative z-20 px-6 sm:px-12 lg:px-24 w-full max-w-7xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors text-sm font-bold tracking-widest uppercase bg-white/10 backdrop-blur-md py-2 px-4 rounded-full border border-white/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Blog
            </Link>
            
            <div className="mb-6">
              <span className="px-4 py-1.5 bg-[#3bb4ff] text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight drop-shadow-xl leading-[1.1]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-white/90 mt-8 max-w-4xl">
              {post.author && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mb-0.5">Author</p>
                    <p className="text-sm font-bold text-white">{post.author}</p>
                  </div>
                </div>
              )}
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-white/60" />
                <div>
                  <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mb-0.5">Published</p>
                  <p className="text-sm font-bold text-white">{post.date}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-white/60" />
                <div>
                  <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mb-0.5">Read Time</p>
                  <p className="text-sm font-bold text-white">{post.readTime || '5 min read'}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body */}
        <article className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 w-full py-12">
          <div className="prose-container grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Social Share Sidebar (Desktop) */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-32 flex flex-col gap-4">
                <button onClick={handleShare} title="Share Article" className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-500 hover:text-[#3bb4ff] hover:border-[#3bb4ff] transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-11 bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100">
              <div 
                className="
                  text-lg text-slate-700 leading-relaxed font-medium
                  [&>p]:mb-8 [&>p:last-child]:mb-0
                  [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:text-[#01134c] [&>h2]:mt-14 [&>h2]:mb-6
                  [&>h3]:text-2xl [&>h3]:font-bold [&>h3]:text-slate-800 [&>h3]:mt-10 [&>h3]:mb-4
                  [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-8 [&>ul>li]:mb-2 [&>ul>li]:text-slate-700
                  [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-8 [&>ol>li]:mb-2 [&>ol>li]:text-slate-700
                  [&>blockquote]:border-l-4 [&>blockquote]:border-[#3bb4ff] [&>blockquote]:pl-6 [&>blockquote]:py-2 [&>blockquote]:my-8 [&>blockquote]:italic [&>blockquote]:text-slate-600 [&>blockquote]:bg-slate-50
                  [&>a]:text-[#3bb4ff] [&>a]:font-medium [&>a:hover]:underline
                  [&>img]:rounded-2xl [&>img]:shadow-md [&>img]:my-10 [&>img]:w-full
                "
                dangerouslySetInnerHTML={{ 
                  __html: post.content && post.content.length > 20 
                    ? post.content 
                    : `<p>${post.description}</p><p>This is a placeholder for the full content of the article. The system currently only stores brief descriptions for most articles in the database. In a production environment, this area would contain the full rich-text content including headings, paragraphs, lists, and embedded images.</p><h2>Understanding the Context</h2><p>Modern engineering solutions require a deep understanding of multiple domains. This article explores the nuances of implementing scalable systems while maintaining optimal performance and security standards.</p><blockquote>"The most critical aspect of building robust systems is anticipating failure modes before they occur." - Engineering Leadership</blockquote><h3>Key Takeaways</h3><ul><li>Design for resilience from day one</li><li>Implement zero-trust security patterns</li><li>Leverage automation for continuous deployment</li></ul><p>As we continue to evolve our platforms, embracing these methodologies will be crucial for sustained growth and operational excellence.</p>`
                }}
              />
              
              {/* Post Tags */}
              <div className="mt-16 pt-8 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set([post.category, 'Technology', 'Innovation', 'Best Practices'])).filter(Boolean).map((tag: any) => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium hover:bg-slate-200 transition-colors cursor-pointer">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-3xl font-black text-slate-900 mb-10">Read Next</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.id}`} className="group block h-full flex flex-col">
                  <div className="w-full h-52 rounded-2xl overflow-hidden mb-5 shadow-md relative">
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-slate-900 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        {relatedPost.category}
                      </span>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#3bb4ff] transition-colors leading-tight line-clamp-2">
                    {relatedPost.title}
                  </h4>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                    {relatedPost.description}
                  </p>
                  <div className="mt-auto flex items-center gap-3 text-xs text-slate-400 font-medium">
                    <span>{relatedPost.date}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>{relatedPost.readTime || '5 min read'}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-6 sm:px-12 bg-[#01134c] relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f1c307]/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            Subscribe to our newsletter
          </h2>
          <p className="text-blue-200 text-lg mb-10 max-w-2xl mx-auto font-medium">
            Get the latest insights, tutorials, and engineering perspectives delivered straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row max-w-xl mx-auto gap-3">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#3bb4ff] focus:border-transparent transition-all backdrop-blur-sm"
              required
            />
            <button 
              type="submit" 
              className="px-8 py-4 bg-[#f1c307] text-[#01134c] font-black rounded-full hover:bg-white transition-colors duration-300 whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
