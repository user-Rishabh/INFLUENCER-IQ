'use client';

import Link from 'next/link';
import { Play, Camera, MessageCircle, ChevronRight } from 'lucide-react';

const demos = [
  {
    name: 'TechRaj',
    email: 'techraj@demo.com',
    initials: 'TR',
    color: 'bg-gold text-luxury-black',
    channels: [<Play key="yt" className="h-4 w-4" />, <Camera key="ig" className="h-4 w-4" />, <MessageCircle key="tw" className="h-4 w-4" />],
    stats: [
        { label: 'Deals', value: '8' },
        { label: 'Earned', value: '₹3.1L' },
        { label: 'Channels', value: '3' }
    ]
  },
  {
    name: 'SnehaBuilds',
    email: 'sneha@demo.com',
    initials: 'SB',
    color: 'bg-green-500 text-white',
    channels: [<Play key="yt" className="h-4 w-4" />, <Camera key="ig" className="h-4 w-4" />],
    stats: [
        { label: 'Deals', value: '6' },
        { label: 'Earned', value: '₹2.4L' },
        { label: 'Channels', value: '2' }
    ]
  }
];

export function DemoAccounts() {
  return (
    <section id="demo" className="py-24 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-white mb-4 italic underline decoration-gold/30">Try the experience.</h2>
          <p className="text-white/40">Log in with a pre-configured demo account to explore the dashboard.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {demos.map((demo) => (
            <div key={demo.name} className="bg-luxury-zinc/80 backdrop-blur-xl border border-white/5 p-8 rounded-[2rem] hover:border-gold/20 transition-all flex flex-col">
              <div className="flex items-center gap-6 mb-8">
                <div className={`w-16 h-16 rounded-2xl ${demo.color} flex items-center justify-center text-xl font-bold font-serif`}>
                    {demo.initials}
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white leading-none mb-2">{demo.name}</h3>
                  <div className="flex items-center gap-3 text-white/40">
                    {demo.channels}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {demo.stats.map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                    <div className="text-[10px] text-white/30 uppercase font-black tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <div className="text-xs">
                        <span className="text-white/30 block mb-1">Email</span>
                        <code className="text-gold font-bold">{demo.email}</code>
                    </div>
                    <div className="text-xs text-right">
                        <span className="text-white/30 block mb-1">Pass</span>
                        <code className="text-gold font-bold">demo1234</code>
                    </div>
                </div>
                <Link 
                    href={`/login?email=${demo.email}`} 
                    className="w-full py-4 bg-white/5 hover:bg-gold hover:text-luxury-black text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group"
                >
                    Login as {demo.name}
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
