'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 py-6",
      isScrolled ? "bg-background/40 backdrop-blur-xl border-b border-border/50 py-4" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-black text-foreground tracking-tighter">
          Influencer<span className="text-primary italic">IQ</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          {['Features', 'Intelligence', 'Demo'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground hover:text-primary transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link 
            href="/login" 
            className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            Terminal
          </Link>
          <Link 
            href="/signup" 
            className="px-8 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-all shadow-xl shadow-primary/20"
          >
            Access Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
