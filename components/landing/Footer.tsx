'use client';

import Link from 'next/link';
<<<<<<< HEAD

export function CTASection() {
  return (
    <section className="py-32 relative bg-luxury-black overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gold/10 blur-[150px] rounded-full" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-black text-white mb-8">Stop losing deals to the chaos.</h2>
        <p className="text-xl text-white/40 mb-12 max-w-xl mx-auto">
          Join 500+ creators building their brand business with InfluencerIQ. Scale your revenue, not your stress.
        </p>
        <Link 
          href="/signup" 
          className="inline-block px-12 py-5 bg-gold text-luxury-black text-lg font-black rounded-full hover:bg-gold-light transition-all transform hover:scale-105 shadow-2xl shadow-gold/20"
        >
          Get Started for Free
=======
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-24 bg-[#1A1A2E] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F5C842] blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#E85D5D] blur-[100px] rounded-full" />
      </div>
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight"
        >
          Stop losing deals to chaos.
        </motion.h2>
        <p className="text-white/50 text-lg mb-10 font-medium">
          Join creators building their brand business with InfluencerIQ.
        </p>
        <Link
          href="/signup"
          className="group relative overflow-hidden inline-flex items-center gap-3 px-10 py-5 bg-[#F5C842] text-[#1A1A2E] text-base font-black rounded-2xl hover:scale-[1.03] transition-all duration-150 shadow-[0_8px_40px_rgba(245,200,66,0.3)]"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
          Get Started Free
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
>>>>>>> master
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
<<<<<<< HEAD
    <footer className="bg-luxury-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left">
            <Link href="/" className="text-3xl font-serif font-bold text-white tracking-tighter">
              Influencer<span className="text-gold">IQ</span>
            </Link>
            <p className="text-white/30 text-sm mt-4 max-w-xs">
              The modern brand deal OS for the next generation of professional creators.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] uppercase font-bold text-white/60 tracking-widest">Built with Next.js 14 • Supabase • Tailwind</span>
            </div>
            <div className="text-[10px] text-white/20 uppercase font-black tracking-[0.3em]">
                &copy; 2026 InfluencerIQ. All Rights Reserved.
            </div>
          </div>
        </div>
=======
    <footer className="bg-[#1A1A2E] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#F5C842] flex items-center justify-center">
            <span className="text-[#1A1A2E] text-xs font-black">IQ</span>
          </div>
          <span className="text-base font-black text-white">
            Influencer<span className="text-[#F5C842]">IQ</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">
            Next.js 14 · Supabase · Tailwind
          </span>
        </div>
        <p className="text-xs text-white/20 font-semibold">© 2026 InfluencerIQ. All rights reserved.</p>
>>>>>>> master
      </div>
    </footer>
  );
}
