"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LogInIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Capabilities", path: "/capabilities" },
  { name: "Services", path: "/services" },
  { name: "Industries", path: "/industries" },
  { name: "Events", path: "/events" },
  { name: "Courses", path: "/courses", isDropdown: true },
  { name: "Careers", path: "/careers" },
  { name: "Blog", path: "/blog" },
  { name: "About Us", path: "/about-us" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [navLinks, setNavLinks] = useState<any[]>(NAV_LINKS);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  // Scroll detection logic
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Fetch courses for dropdown - show ALL so newly added programs appear
    fetch('/api/db')
      .then(res => res.json())
      .then(data => {
        if (data && data.trainings) {
          setCourses(data.trainings);
        }
        if (data && data.navbar_settings && data.navbar_settings.length > 0) {
          setNavLinks(data.navbar_settings);
        }
      })
      .catch(err => console.error(err));
      
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Desktop events dropdown logic
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setEventsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleEventsEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setEventsOpen(true);
  };

  const handleEventsLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setEventsOpen(false);
    }, 300);
  };

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname?.startsWith(path);
  };

  return (
    <header className="fixed top-2 inset-x-0 z-50 flex justify-center px-4 md:px-8 pointer-events-none">

      {/* Floating Glass Dock */}
      <motion.div
        className={`pointer-events-auto flex items-center justify-between w-full max-w-[1400px] backdrop-blur-2xl rounded-full px-4 py-2.5 relative transition-all duration-500 ${
          scrolled
            ? 'bg-[#00134b] shadow-[0_8px_32px_rgba(0,0,0,0.6)] border-t border-x border-white/5 border-b-0'
            : 'bg-[#00134b] shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/15'
        }`}
      >
        {/* Animated Gradient Bottom Border */}
        <div 
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] bg-gradient-to-r from-transparent via-[#f1c307] to-transparent transition-all duration-700 ease-out ${
            scrolled ? 'w-[85%] opacity-100' : 'w-0 opacity-0'
          }`}
        />

        {/* Logo */}
        <Link href="/" className="flex-shrink-0 z-10 flex items-center gap-2 pl-2">
          <Image
            src="/logo/logo.jpg"
            alt="MQGen Solutions Logo"
            width={180}
            height={60}
            className="h-8 md:h-12 w-auto object-contain drop-shadow-md"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1 relative" onMouseLeave={() => setHoveredLink(null)}>
          {navLinks.map((link) => {
            const active = isActive(link.path);

            return (
              <div
                key={link.name}
                className="relative px-4 py-2"
                onMouseEnter={() => {
                  setHoveredLink(link.name);
                  if (link.isDropdown) handleEventsEnter();
                  else handleEventsLeave();
                }}
                ref={link.isDropdown ? dropdownRef : null}
              >
                {/* Hover/Active Pill Background (Liquid Effect) */}
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                {link.isDropdown ? (
                  <>
                    <button
                      onClick={() => setEventsOpen(!eventsOpen)}
                      className={`flex items-center gap-1.5 text-[15px] font-semibold transition-colors duration-200 ${active ? "text-[#f1c307]" : "text-white/90 hover:text-white"}`}
                    >
                      {link.name}
                      <ChevronDown size={16} className={`transition-transform duration-300 ${eventsOpen ? "rotate-180" : ""}`} />
                    </button>

                    {/* Desktop Dropdown */}
                    <AnimatePresence>
                      {eventsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-[calc(100%+1.5rem)] left-1/2 -translate-x-1/2 w-[550px] max-w-[90vw] bg-[#010a2a]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-3 shadow-2xl"
                          onMouseEnter={handleEventsEnter}
                          onMouseLeave={handleEventsLeave}
                        >
                          <Link
                            href="/courses"
                            className="group flex flex-col gap-1.5 rounded-2xl p-4 hover:bg-white/5 transition-colors"
                            onClick={() => setEventsOpen(false)}
                          >
                            <span className={`${pathname === '/courses' ? 'text-[#f1c307]' : 'text-white group-hover:text-[#f1c307]'} text-sm font-black uppercase tracking-wider transition-colors`}>All Courses</span>
                            <span className="text-white/60 text-sm font-medium">Explore all upcoming programs</span>
                          </Link>
                          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-1" />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[350px] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/40">
                            {courses.map(course => (
                              <Link
                                key={course.id}
                                href={`/courses/${course.id}`}
                                className="group flex flex-col gap-1.5 rounded-2xl p-3 hover:bg-white/5 transition-colors"
                                onClick={() => setEventsOpen(false)}
                              >
                                <span className="text-white group-hover:text-[#f1c307] text-sm font-bold transition-colors">{course.title}</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={link.path}
                    className={`text-[15px] font-semibold transition-colors duration-200 flex items-center relative ${active ? "text-[#f1c307]" : "text-white/90 hover:text-white"}`}
                  >
                    {link.name}
                    {active && (
                      <motion.div
                        layoutId="activeDot"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#f1c307] shadow-[0_0_10px_#f1c307]"
                      />
                    )}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 z-10">
          <Link
            href="/login"
            className="hidden lg:flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0a9905] hover:bg-[#f1c307] text-white hover:text-[#00134b] font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(241,195,7,0.4)]"
            aria-label="Login"
          >
            <LogInIcon size={18} />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-full bg-white/10 text-white hover:bg-[#f1c307] hover:text-[#00134b] transition-colors border border-white/5"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </motion.div>

      {/* Modern Glass Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-24 inset-x-4 max-w-lg mx-auto bg-[#010a2a]/95 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 shadow-2xl xl:hidden pointer-events-auto"
          >
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const active = isActive(link.path);

                if (link.isDropdown) {
                  return (
                    <div key={link.name} className="flex flex-col">
                      <button
                        onClick={() => setEventsOpen(!eventsOpen)}
                        className="flex items-center justify-between p-4 rounded-xl text-lg font-bold text-white hover:bg-white/5 transition-colors"
                      >
                        {link.name}
                        <ChevronDown size={20} className={`transition-transform ${eventsOpen ? "rotate-180 text-[#f1c307]" : ""}`} />
                      </button>

                      <AnimatePresence>
                        {eventsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col gap-2 pl-6 ml-4 border-l-2 border-white/10 mt-1 mb-2"
                          >
                            <Link
                              href="/courses"
                              className={`py-2.5 font-semibold transition-colors ${pathname === '/courses' ? 'text-[#f1c307]' : 'text-white/70 hover:text-[#f1c307]'}`}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              All Courses
                            </Link>
                            <div className="max-h-[300px] overflow-y-auto pr-2 flex flex-col gap-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/40">
                              {courses.map(course => (
                                <Link
                                  key={course.id}
                                  href={`/courses/${course.id}`}
                                  className="py-2 font-medium text-sm transition-colors text-white/60 hover:text-[#f1c307]"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  - {course.title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`p-4 rounded-xl text-lg font-bold transition-all flex items-center gap-4 ${active ? "bg-white/5 text-[#f1c307]" : "text-white hover:bg-white/5"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {active && <span className="w-2 h-2 rounded-full bg-[#f1c307] shadow-[0_0_8px_#f1c307]" />}
                    {link.name}
                  </Link>
                );
              })}

              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-4" />

              <Link
                href="/login"
                className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-[#0a9905] text-white font-black uppercase tracking-widest text-sm hover:bg-[#f1c307] hover:text-[#00134b] transition-all shadow-lg hover:shadow-[0_0_20px_rgba(241,195,7,0.4)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <LogInIcon size={20} />
                Login
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}