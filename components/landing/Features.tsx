'use client';

import { Layers, Layout, Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function Features() {
  const features = [
    {
      title: 'Multi-channel Management',
      desc: 'Centralize your YouTube, Instagram, and Twitter channels in one unified dashboard.',
      icon: Layers,
    },
    {
      title: 'Kanban Deal Board',
      desc: 'Visualize your brand deals from pitched to paid with our intuitive drag-and-drop board.',
      icon: Layout,
    },
    {
      title: 'Deadline Calendar',
      desc: 'Stay ahead of your deliverables with a purpose-built calendar for creator deadlines.',
      icon: Calendar,
    },
    {
      title: 'Earnings Intelligence',
      desc: 'Gain deep insights into your revenue streams and project your future creator income.',
      icon: TrendingUp,
    },
  ];

  return (
    <section id="features" className="py-24 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-white mb-4">
            Powerful tools for <span className="text-gold">serious creators.</span>
          </h2>
          <p className="text-white/40 max-w-xl">
            Everything you need to run your channel like a professional business. No more messy spreadsheets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 bg-luxury-zinc/50 border border-white/5 rounded-3xl hover:border-gold/30 transition-all group"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <feature.icon className="h-6 w-6 text-gold" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
