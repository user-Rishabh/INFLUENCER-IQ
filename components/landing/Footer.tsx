'use client';

import Link from 'next/link';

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
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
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
      </div>
    </footer>
  );
}
