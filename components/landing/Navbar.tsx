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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-luxury-black/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-bold text-white tracking-tight">
          Influencer<span className="text-gold">IQ</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'How it works', 'Demo'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-sm font-medium text-white/70 hover:text-gold transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="px-5 py-2 text-sm font-medium text-white hover:text-gold transition-colors"
          >
            Sign In
          </Link>
          <Link 
            href="/signup" 
            className="px-6 py-2.5 text-sm font-bold bg-gold text-luxury-black rounded-full hover:bg-gold-light transition-all transform hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
