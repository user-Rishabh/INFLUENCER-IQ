'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
<<<<<<< HEAD
import { Terminal, Lock } from 'lucide-react';
=======
>>>>>>> master

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
<<<<<<< HEAD
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className={cn(
          "w-full max-w-5xl flex items-center justify-between px-10 py-5 mx-6 pointer-events-auto transition-all duration-500 rounded-[2rem] border",
          isScrolled 
            ? "bg-card/60 backdrop-blur-3xl border-primary/20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] scale-[0.98]" 
            : "bg-transparent border-transparent"
        )}
      >
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:rotate-12 transition-transform shadow-lg">
            <span className="text-primary font-serif font-black">I</span>
          </div>
          <span className="text-2xl font-serif font-black text-foreground tracking-tighter group-hover:opacity-80 transition-opacity">
            Influencer<span className="text-primary italic">IQ</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-12 bg-white/5 px-8 py-3 rounded-2xl border border-white/5">
          {['Features', 'Intelligence', 'Protocol'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 hover:text-primary transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300" />
=======
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 pointer-events-none">
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
        className={cn(
          'w-full max-w-5xl flex items-center justify-between px-6 py-3.5 mx-6 pointer-events-auto transition-all duration-300 rounded-2xl',
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl border border-[#E8DDD0] shadow-lg'
            : 'bg-white/60 backdrop-blur-md border border-[#E8DDD0]/60'
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-[#1A1A2E] flex items-center justify-center group-hover:scale-105 transition-transform shadow">
            <span className="text-[#F5C842] text-xs font-black">IQ</span>
          </div>
          <span className="text-lg font-black text-[#1A1A2E] tracking-tight">
            Influencer<span className="text-[#C49A0A]">IQ</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'How It Works', 'Pricing'].map(item => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-semibold text-[#1A1A2E]/60 hover:text-[#1A1A2E] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-[#F5C842] group-hover:w-full transition-all duration-200" />
>>>>>>> master
            </Link>
          ))}
        </div>

<<<<<<< HEAD
        <div className="flex items-center gap-8">
          <Link 
            href="/login" 
            className="hidden sm:flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 hover:text-foreground transition-colors"
          >
            <Terminal className="h-4 w-4" />
            Terminal
          </Link>
          <Link 
            href="/signup" 
            className="group relative flex items-center gap-2 px-10 py-4 text-[10px] font-black uppercase tracking-[0.25em] bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-all shadow-[0_15px_30px_-5px_rgba(197,160,89,0.3)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <Lock className="h-3 w-3" />
            <span>Access Node</span>
=======
        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-flex text-sm font-semibold text-[#1A1A2E]/60 hover:text-[#1A1A2E] transition-colors px-3 py-2"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 bg-[#1A1A2E] text-white text-sm font-bold rounded-xl shadow-md hover:scale-[1.03] active:scale-95 transition-all duration-150"
          >
            <div className="absolute inset-0 bg-[#F5C842]/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
            Get Started Free
>>>>>>> master
          </Link>
        </div>
      </motion.div>
    </nav>
  );
}
