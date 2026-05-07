'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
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
            </Link>
          ))}
        </div>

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
          </Link>
        </div>
      </motion.div>
    </nav>
  );
}
