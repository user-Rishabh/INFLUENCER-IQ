'use client';

import { motion } from 'framer-motion';

export function Metrics() {
  const stats = [
    { label: 'Platform Capacity', value: 'Unlimited', desc: 'Infinite Scaling' },
    { label: 'Strategic Tiers', value: '4 Pillars', desc: 'Full Pipeline' },
    { label: 'Protocol Slippage', value: '0.00%', desc: 'Zero Latency' },
    { label: 'Access Tier', value: 'Executive', desc: 'Standard Protocol' },
  ];

  return (
    <section className="relative py-24 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative p-8 bg-card/40 backdrop-blur-3xl border border-white/5 rounded-[2rem] hover:border-primary/30 transition-all duration-500 shadow-xl"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent group-hover:w-1/2 transition-all duration-700" />
              
              <div className="text-4xl md:text-5xl font-serif font-black text-primary mb-3 group-hover:scale-105 transition-transform duration-500">
                {stat.value}
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-black text-foreground uppercase tracking-[0.25em]">
                  {stat.label}
                </div>
                <div className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.2em]">
                  {stat.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
