"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const [view, setView] = useState<'login' | 'forgot'>('login');
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Forgot Password State
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Eye Toggles
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password })
      });
      
      const data = await res.json();
      if (data.success) {
        // Successful login
        router.push('/admin');
      } else {
        setError(data.error || 'Invalid email or password.');
      }
    } catch (err) {
      setError('An error occurred while connecting to the server.');
    }
    setLoading(false);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset', email: resetEmail, newPassword })
      });
      
      const data = await res.json();
      
      if (!data.success) {
        setError(data.error || 'Email address not found or not authorized.');
        setLoading(false);
        return;
      }
      
      setSuccess('Password updated successfully. You can now sign in.');
      setTimeout(() => {
        setView('login');
        setResetEmail('');
        setNewPassword('');
        setConfirmPassword('');
        setSuccess('');
        setError('');
      }, 2500);
    } catch (err) {
      setError('Failed to update password.');
    }
    setLoading(false);
  };

  return (
    <div className="h-screen w-full flex bg-white overflow-hidden">
      
      {/* Left Side: Modern Pro Max Visuals */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 lg:p-24 overflow-hidden bg-[#00134b]">
        {/* Deep Animated Mesh Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#f1c307]/10 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-[#3bb4ff]/10 rounded-full blur-[150px] animate-[pulse_10s_ease-in-out_infinite_reverse]" />
          <div className="absolute top-[20%] right-[10%] w-[50%] h-[50%] bg-[#0a9905]/10 rounded-full blur-[100px] animate-[pulse_12s_ease-in-out_infinite]" />
        </div>

        {/* Abstract SVG Decorations */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-100">
          <svg className="absolute w-[150%] h-[150%] left-[-25%] top-[-25%] animate-[spin_60s_linear_infinite]" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3bb4ff" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#f1c307" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0a9905" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle cx="500" cy="500" r="300" fill="none" stroke="url(#ringGrad)" strokeWidth="4" strokeDasharray="15 30" />
            <circle cx="500" cy="500" r="400" fill="none" stroke="url(#ringGrad)" strokeWidth="2" />
            <circle cx="500" cy="500" r="500" fill="none" stroke="url(#ringGrad)" strokeWidth="8" strokeDasharray="40 60" />
            <circle cx="500" cy="500" r="600" fill="none" stroke="url(#ringGrad)" strokeWidth="2" strokeDasharray="10 20" />
          </svg>
          
          <svg className="absolute w-[120%] h-[120%] right-[-10%] bottom-[-10%] opacity-80 animate-[pulse_8s_ease-out_infinite]" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
            <path d="M100,800 C300,500 500,700 800,200 L800,800 Z" fill="url(#ringGrad)" />
            <path d="M0,800 C200,600 400,650 800,400 L800,800 Z" fill="#010a2a" opacity="0.6" />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md mb-8 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#3bb4ff] animate-pulse" />
              <span className="text-[#3bb4ff] text-[10px] font-black uppercase tracking-widest">Enterprise Access</span>
            </div>
            <h2 className="text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-8 tracking-tighter">
              Architecting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-[#f1c307]">
                Tomorrow.
              </span>
            </h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed max-w-md">
              {view === 'login' 
                ? "Authenticate to access mission-critical infrastructure, deploy intelligent workflows, and scale your operations globally."
                : "Securely recover your credentials to maintain continuous access to your enterprise ecosystem."}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-5 mt-12">
          <p className="text-sm font-medium text-slate-500">
            Join thousands of engineers building on <span className="text-white font-bold tracking-wide">MQGen</span>.
          </p>
        </div>
      </div>

      {/* Right Side: Dynamic Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative overflow-hidden bg-slate-50/50">
        
        {/* Right Side Decorations */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Subtle Corner Glows */}
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#3bb4ff]/10 rounded-full blur-[80px] animate-[pulse_6s_ease-in-out_infinite]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#f1c307]/10 rounded-full blur-[80px] animate-[pulse_8s_ease-in-out_infinite]" />
          
          {/* Light Grid Pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.4]" xmlns="http://www.w3.org/2000/svg">
             <defs>
               <pattern id="lightGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                 <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#cbd5e1" strokeWidth="0.5"/>
               </pattern>
             </defs>
             <rect width="100%" height="100%" fill="url(#lightGrid)" />
          </svg>
          
          {/* Diagonal abstract line */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0,100 L100,0" stroke="#3bb4ff" strokeWidth="0.2" fill="none" />
             <path d="M10,100 L100,10" stroke="#f1c307" strokeWidth="0.1" fill="none" />
          </svg>
        </div>

        <div className="w-full max-w-md relative z-10 bg-white/70 backdrop-blur-2xl p-8 sm:p-10 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-white">
          
          {/* Logo and Back to Home in same row */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#01134c] transition-colors group">
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Home
            </Link>
            
            <Link href="/" className="inline-flex items-center group">
              <img 
                src="/logo/logo.jpg" 
                alt="MQGen Solutions Logo" 
                className="h-16 w-auto object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>

          {view === 'login' ? (
            <div className="animate-[fade-in-up_0.4s_ease-out_forwards]">
              <div className="mb-6">
                <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Welcome Back</h3>
                <p className="text-slate-500 font-light">Please enter your details to sign in.</p>
              </div>

              <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                {/* Fixed height container to prevent layout shift */}
                <div className="h-[48px] -mb-2">
                  <div className={`h-full px-4 flex items-center rounded-4xl text-sm font-medium border border-red-100 bg-red-50 text-red-600 transition-opacity duration-300 ${error ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    {error}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Corporate Email</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-4xl px-4 py-3 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all text-slate-900 font-medium" 
                    placeholder="name@company.com" 
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Password</label>
                    <button 
                      type="button"
                      onClick={() => setView('forgot')}
                      className="text-xs font-bold text-[#3bb4ff] hover:text-[#01134c] transition-colors cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input 
                      type={showLoginPassword ? "text" : "password"} 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-4xl px-4 py-3 pr-12 focus:outline-none focus:border-[#3bb4ff] focus:ring-1 focus:ring-[#3bb4ff] transition-all text-slate-900 font-medium font-mono" 
                      placeholder="••••••••" 
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors p-1"
                      title={showLoginPassword ? "Hide password" : "Show password"}
                    >
                      {showLoginPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.016 10.016 0 013.682-.763c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" /></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      )}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="mt-2 w-full bg-[#01134c] text-white rounded-4xl py-4 font-bold uppercase tracking-widest text-sm hover:bg-[#3bb4ff] transition-all shadow-xl hover:shadow-[#3bb4ff]/30 active:scale-[0.98] disabled:opacity-70"
                >
                  {loading ? 'Authenticating...' : 'Sign In'}
                </button>
                
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-500">
                  Don't have an account?{' '}
                  <Link href="/contact" className="font-bold text-[#01134c] hover:text-[#3bb4ff] transition-colors">
                    Contact your administrator
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <div className="animate-[fade-in-up_0.4s_ease-out_forwards]">
              <div className="mb-6">
                <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Reset Password</h3>
                <p className="text-slate-500 font-light">Create a new secure password for your account.</p>
              </div>

              <form className="flex flex-col gap-4" onSubmit={handleResetPassword}>
                {/* Fixed height container to prevent layout shift */}
                <div className="h-[48px] -mb-1">
                  <div className={`h-full px-4 flex items-center rounded-4xl text-sm font-medium border transition-opacity duration-300 ${error ? 'bg-red-50 text-red-600 border-red-100 opacity-100' : success ? 'bg-green-50 text-green-600 border-green-100 opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    {error || success}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Corporate Email</label>
                  <input 
                    type="email" 
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-4xl px-4 py-3 focus:outline-none focus:border-[#0a9905] focus:ring-1 focus:ring-[#0a9905] transition-all text-slate-900 font-medium" 
                    placeholder="name@company.com" 
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">New Password</label>
                  <div className="relative">
                    <input 
                      type={showNewPassword ? "text" : "password"} 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-4xl px-4 py-3 pr-12 focus:outline-none focus:border-[#0a9905] focus:ring-1 focus:ring-[#0a9905] transition-all text-slate-900 font-medium font-mono" 
                      placeholder="••••••••" 
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors p-1"
                      title={showNewPassword ? "Hide password" : "Show password"}
                    >
                      {showNewPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.016 10.016 0 013.682-.763c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" /></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Confirm Password</label>
                  <div className="relative">
                    <input 
                      type={showConfirmPassword ? "text" : "password"} 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-4xl px-4 py-3 pr-12 focus:outline-none focus:border-[#0a9905] focus:ring-1 focus:ring-[#0a9905] transition-all text-slate-900 font-medium font-mono" 
                      placeholder="••••••••" 
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors p-1"
                      title={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.016 10.016 0 013.682-.763c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" /></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      )}
                    </button>
                  </div>
                </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="mt-2 group relative w-full flex justify-center py-4 px-4 border border-transparent rounded-4xl text-sm font-black uppercase tracking-widest text-white bg-[#01134c] hover:bg-[#3bb4ff] hover:shadow-xl focus:outline-none transition-all disabled:opacity-70"
                  >
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>
                
              </form>

              <div className="mt-6 text-center">
                <button 
                  onClick={() => setView('login')}
                  className="text-sm font-bold text-slate-500 hover:text-[#01134c] transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  Back to Sign In
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}