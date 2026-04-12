'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown, Zap, Shield, BarChart3, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20 overflow-hidden bg-background">
      {/* HIGH-FIDELITY ANIMATED BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#6366f1]/10 blur-[150px] rounded-full transition-all duration-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-tr from-primary/5 via-transparent to-purple-500/5 blur-[100px] opacity-50" />
        
        {/* Animated Mesh Grid */}
        <div className="absolute inset-0 opacity-[0.15]" 
             style={{ 
               backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
               backgroundSize: '40px 40px' 
             }} 
        />
        
        {/* Dynamic Beam Effect */}
        <motion.div 
          animate={{ 
            x: ['-100%', '100%'],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* UPPER LABEL */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-card/40 backdrop-blur-2xl border border-white/10 mb-10 shadow-[0_8px_32px_rgba(0,0,0,0.1)] group cursor-default"
        >
          <div className="relative flex h-2 w-2">
            <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></div>
            <div className="relative inline-flex rounded-full h-2 w-2 bg-primary shadow-[0_0_10px_hsl(var(--primary))]"></div>
          </div>
          <span className="text-[10px] font-black text-foreground/80 uppercase tracking-[0.3em]">Protocol Unified v1.0.42</span>
          <div className="h-4 w-[1px] bg-white/10 mx-1" />
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] group-hover:translate-x-1 transition-transform">Live Intelligence</span>
        </motion.div>

        {/* MAIN TITLE */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl font-serif font-black text-foreground leading-[1.05] mb-8 tracking-tighter">
            Executive Control for<br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary/40 italic">Modern Titans.</span>
          </h1>
        </motion.div>

        {/* SUBTITLE */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-muted-foreground/80 max-w-3xl mx-auto mb-14 font-medium leading-relaxed"
        >
          InfluencerIQ is the ultra-high-fidelity operating system. Orchestrate your brand deals, automate complex fulfillment reminders, and master your fiscal trajectory with precision.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <Link 
            href="/signup" 
            className="group relative w-full sm:w-auto px-16 py-6 bg-primary text-primary-foreground font-black uppercase tracking-[0.3em] text-[12px] rounded-2xl hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(197,160,89,0.4)] overflow-hidden flex items-center justify-center gap-3"
          >
            <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <Zap className="h-4 w-4 fill-current" />
            Initialize Terminal
          </Link>
          <Link 
            href="#features" 
            className="w-full sm:w-auto px-16 py-6 border border-border/50 bg-card/20 backdrop-blur-2xl text-foreground font-black uppercase tracking-[0.3em] text-[12px] rounded-2xl hover:bg-muted/50 transition-all shadow-xl flex items-center justify-center gap-3 group"
          >
            <BarChart3 className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            Audit Intelligence
          </Link>
        </motion.div>

        {/* TRUST BADGE (Subtle) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-10 opacity-30 grayscale hover:grayscale-0 transition-all duration-500"
        >
          <div className="flex items-center gap-2 font-serif font-black text-xl italic"><Star className="h-5 w-5 text-primary fill-primary" /> Authority</div>
          <div className="flex items-center gap-2 font-serif font-black text-xl italic"><Shield className="h-5 w-5 text-primary fill-primary" /> Provenance</div>
          <div className="flex items-center gap-2 font-serif font-black text-xl italic"><Zap className="h-5 w-5 text-primary fill-primary" /> Velocity</div>
        </motion.div>
      </div>

      {/* FOOTER SCROLL INDICATOR */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer group"
      >
        <span className="text-[9px] uppercase font-black tracking-[0.4em] text-foreground/40 group-hover:text-primary transition-colors">Vertical Protocol Scroll</span>
        <div className="relative w-[1px] h-12 bg-white/10 overflow-hidden">
          <motion.div 
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
