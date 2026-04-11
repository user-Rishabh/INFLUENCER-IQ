'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export function ExceptionalFeatures() {
  return (
    <section className="py-24 bg-[#0a0b0d]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-white mb-4">What makes us different</h2>
          <p className="text-white/40">Exclusive features designed for high-growth creators.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Deal Health Score */}
          <div className="bg-luxury-zinc p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center">
            <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-white/5"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={364.4}
                  initial={{ strokeDashoffset: 364.4 }}
                  whileInView={{ strokeDashoffset: 364.4 * (1 - 0.85) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-gold"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-serif font-black text-white leading-none">85</span>
                <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Health</span>
              </div>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Deal Health Score</h3>
            <p className="text-white/40 text-sm">Our AI analyzes brand history, deliverable status, and deadline proximity to give your deal a status score.</p>
          </div>

          {/* Card 2: Revenue Forecast */}
          <div className="bg-luxury-zinc p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center">
            <div className="w-full h-32 flex items-end justify-center gap-2 mb-8">
              {[40, 65, 45, 90, 75, 100].map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="w-full max-w-[12px] bg-gold/20 rounded-t-sm relative group"
                >
                    {i >= 3 && <div className="absolute inset-0 bg-gold rounded-t-sm" />}
                </motion.div>
              ))}
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Revenue Forecast</h3>
            <p className="text-white/40 text-sm">Visualize your income trail and projected earnings for the next 90 days based on active contracts.</p>
          </div>

          {/* Card 3: Smart Reminders */}
          <div className="bg-luxury-zinc p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center">
            <div className="w-32 h-32 flex items-center justify-center mb-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gold/20 blur-2xl rounded-full" />
                <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center border border-gold/20 relative z-10">
                  <Mail className="h-10 w-10 text-gold" />
                  <motion.div 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-2 -right-2 bg-red-500 w-5 h-5 rounded-full border-2 border-luxury-zinc flex items-center justify-center"
                  >
                    <span className="text-[10px] font-bold text-white">1</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Smart Email Reminders</h3>
            <p className="text-white/40 text-sm">Automated reminders sent to you and the brand 3 days before any deadline. Never leave a deliverable pending.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
