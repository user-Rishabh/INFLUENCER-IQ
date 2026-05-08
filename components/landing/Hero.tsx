'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
<<<<<<< HEAD
import { Zap, Shield, BarChart3, Star } from 'lucide-react';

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
=======
import {
  LayoutDashboard, TrendingUp, Star, ArrowRight, Zap, Shield, CheckCircle
} from 'lucide-react';

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: 'Kanban Deal Board',
    desc: 'Drag deals from Pitched → Negotiating → Live → Paid with spring physics.',
    color: 'bg-[#F5C842]/10 text-[#C49A0A]',
  },
  {
    icon: TrendingUp,
    title: 'Deal Health Score',
    desc: 'Animated circular ring scores every deal 0–100 in real time.',
    color: 'bg-[#E85D5D]/10 text-[#E85D5D]',
  },
  {
    icon: Star,
    title: 'Revenue Forecast',
    desc: 'Count-up numbers and bar charts show confirmed vs potential pipeline.',
    color: 'bg-emerald-500/10 text-emerald-600',
  },
];

const MOCKUP_DEALS = [
  { brand: 'TechCorp', amount: '₹45k', status: 'Live', color: '#22c55e' },
  { brand: 'FashionX', amount: '₹28k', status: 'Negotiating', color: '#F5C842' },
  { brand: 'BrandHub', amount: '₹60k', status: 'Paid', color: '#6366f1' },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 animate-gradient -z-10"
        style={{
          background:
            'linear-gradient(135deg, #F5F0EB 0%, #FDF6E3 30%, #FFF8E7 60%, #F5F0EB 100%)',
        }}
      />
      {/* Gold blob top-left */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#F5C842]/20 blur-[100px] -z-10 animate-pulse" />
      {/* Red blob bottom-right */}
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full bg-[#E85D5D]/15 blur-[80px] -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
        {/* Left: Copy */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A2E] text-[#F5C842] text-xs font-bold tracking-widest uppercase mb-8 shadow-lg"
          >
            <Zap className="h-3 w-3 fill-current" />
            Brand Deal OS · v2.0
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-[#1A1A2E] leading-[1.05] mb-6 tracking-tight"
          >
            Your Brand Deals,{' '}
            <span className="relative inline-block">
              <span className="text-[#F5C842]">Beautifully</span>
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 300 8"
                fill="none"
              >
                <path
                  d="M2 6 C60 2, 140 2, 298 5"
                  stroke="#F5C842"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            Managed.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-[#1A1A2E]/60 max-w-xl mb-10 leading-relaxed font-medium"
          >
            Manage 10–15 deals across YouTube, Instagram & Twitter from one
            premium command center. Health scores, revenue forecasts, automated
            reminders — all in one place.
          </motion.p>

          {/* Trust chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10"
          >
            {['Multi-platform', 'Auto reminders', 'Revenue tracking'].map(t => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A2E]/70 bg-white/70 border border-[#E8DDD0] px-3 py-1.5 rounded-full shadow-sm"
              >
                <CheckCircle className="h-3 w-3 text-[#F5C842]" />
                {t}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Link
              href="/signup"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#1A1A2E] text-white font-bold rounded-2xl text-sm tracking-wide shadow-[0_8px_30px_rgba(26,26,46,0.35)] hover:scale-[1.03] transition-all duration-150"
            >
              <div className="absolute inset-0 bg-[#F5C842]/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
              Get Started Free
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-transparent border-2 border-[#1A1A2E]/20 text-[#1A1A2E] font-bold rounded-2xl text-sm tracking-wide hover:border-[#F5C842] hover:bg-[#F5C842]/5 transition-all duration-150"
            >
              View Demo
              <Shield className="h-4 w-4 opacity-50" />
            </Link>
          </motion.div>
        </div>

        {/* Right: Floating mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 w-full max-w-md"
        >
          <div className="animate-float relative">
            {/* Mockup card */}
            <div className="bg-[#1A1A2E] rounded-3xl p-6 shadow-[0_40px_100px_rgba(26,26,46,0.3)] border border-white/10">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">Deal Pipeline</p>
                  <p className="text-white text-2xl font-black mt-0.5">₹1.33L</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F5C842] flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-[#1A1A2E]" />
                </div>
              </div>
              <div className="space-y-3">
                {MOCKUP_DEALS.map((d, i) => (
                  <motion.div
                    key={d.brand}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.12 }}
                    className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white"
                        style={{ backgroundColor: d.color + '33', border: `1px solid ${d.color}40` }}
                      >
                        {d.brand[0]}
                      </div>
                      <span className="text-white/80 text-sm font-semibold">{d.brand}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white font-black text-sm">{d.amount}</span>
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{ color: d.color, backgroundColor: d.color + '22' }}
                      >
                        {d.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
              {/* Health bar */}
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-white/40 font-medium">Deal Health</span>
                  <span className="text-[#F5C842] font-black">82 / 100</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '82%' }}
                    transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-[#F5C842] to-[#22c55e] rounded-full"
                  />
                </div>
              </div>
            </div>
            {/* Floating accent cards */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl px-4 py-2.5 shadow-xl border border-[#E8DDD0] flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-live-dot" />
              <span className="text-xs font-bold text-[#1A1A2E]">3 deals live</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#F5C842] rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2">
              <TrendingUp className="h-3.5 w-3.5 text-[#1A1A2E]" />
              <span className="text-xs font-black text-[#1A1A2E]">+24% this month</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Features row */}
      <div id="features" className="relative z-10 max-w-7xl mx-auto px-6 mt-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-black text-[#1A1A2E] mb-3">
            Everything a Creator Needs
          </h2>
          <p className="text-[#1A1A2E]/50 font-medium">
            Built for the modern influencer managing real money and real deadlines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/70 backdrop-blur-sm border border-[#E8DDD0] rounded-2xl p-8 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200"
            >
              <div className={`inline-flex p-3 rounded-xl mb-5 ${f.color}`}>
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-black text-[#1A1A2E] mb-2">{f.title}</h3>
              <p className="text-[#1A1A2E]/55 text-sm leading-relaxed font-medium">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
>>>>>>> master
    </section>
  );
}
