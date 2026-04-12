'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertCircle, 
  Info,
  Download,
  Zap
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { getDeals, getChannels, computeHealthScore } from '@/lib/supabase/actions';
import { Deal, Channel } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, addMonths } from 'date-fns';

export default function ReportsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [d, c] = await Promise.all([getDeals(), getChannels()]);
        setDeals(d);
        setChannels(c);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  // Forecast Logic
  const months = [0, 1, 2].map(i => addMonths(new Date(), i));
  const forecastData = months.map(m => {
    const monthName = format(m, 'MMM yyyy');
    const confirmed = deals.filter(d => d.status === 'paid' && format(new Date(d.deadline), 'MMM yyyy') === monthName).reduce((acc, d) => acc + d.amount, 0);
    const likely = deals.filter(d => d.status === 'live' && format(new Date(d.deadline), 'MMM yyyy') === monthName).reduce((acc, d) => acc + d.amount, 0);
    const potential = deals.filter(d => ['negotiating', 'pitched'].includes(d.status) && format(new Date(d.deadline), 'MMM yyyy') === monthName).reduce((acc, d) => acc + d.amount, 0);
    
    return {
      name: monthName,
      confirmed,
      likely: confirmed + likely,
      potential: confirmed + likely + potential,
      rawConfirmed: confirmed,
      rawLikely: likely,
      rawPotential: potential
    };
  });

  const criticalDeals = deals.filter(d => computeHealthScore(d) < 50);

  if (isLoading) return <div className="space-y-8 p-8 animate-pulse">
    <div className="h-64 bg-white/5 rounded-3xl" />
    <div className="h-96 bg-white/5 rounded-3xl" />
  </div>;

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-gold mb-2">
             <Zap className="h-4 w-4 fill-gold" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em]">Intelligence Platform</span>
           </div>
          <h1 className="text-4xl font-serif font-black mb-2">Advanced Reports</h1>
          <p className="text-white/40">Visualizing your growth, health, and market performance.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-gold text-luxury-black font-black rounded-xl hover:bg-gold-light transition-all shadow-lg shadow-gold/20">
          <Download className="h-4 w-4" />
          GENERATE FULL REPORT
        </button>
      </div>

      {/* REVENUE FORECAST */}
      <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
        
        <h3 className="text-2xl font-serif font-bold mb-8">3-Month Revenue Forecast</h3>
        
        <div className="h-[300px] w-full mb-8">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#ffffff40', fontSize: 12 }} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0d0f12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="potential" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
              <Area type="monotone" dataKey="likely" stroke="#D4AF37" strokeWidth={2} fill="#D4AF37" fillOpacity={0.1} />
              <Area type="monotone" dataKey="confirmed" stroke="#22c55e" strokeWidth={2} fill="#22c55e" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           {[
             { label: 'Confirmed', value: forecastData.reduce((acc, d) => acc + d.rawConfirmed, 0), color: 'text-green-500' },
             { label: 'Likely', value: forecastData.reduce((acc, d) => acc + d.rawLikely, 0), color: 'text-gold' },
             { label: 'Potential', value: forecastData.reduce((acc, d) => acc + d.rawPotential, 0), color: 'text-purple-500' },
             { label: 'Total Forecast', value: forecastData.reduce((acc, d) => acc + d.rawConfirmed + d.rawLikely + d.rawPotential, 0), color: 'text-white' },
           ].map((stat, i) => (
             <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5">
               <p className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">{stat.label}</p>
               <p className={cn("text-xl font-serif font-black", stat.color)}>₹{(stat.value / 1000).toFixed(0)}k</p>
             </div>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* HEALTH SCORE PANEL */}
        <div className="lg:col-span-2 space-y-6">
           <div className="p-8 bg-zinc-900 border border-white/5 rounded-[2.5rem]">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl font-serif font-bold">Deal Health Intelligence</h3>
                  <p className="text-xs text-white/40">AI-powered scoring based on deadline, status & value.</p>
                </div>
                <div className="p-2 bg-white/5 rounded-xl cursor-help group relative">
                  <Info className="h-4 w-4 text-white/40" />
                  <div className="absolute bottom-full right-0 mb-2 w-48 p-4 bg-luxury-black border border-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none shadow-2xl">
                     <p className="text-[10px] text-white/60 leading-relaxed font-bold">
                       - Deadline proximity: 40 pts<br/>
                       - Status progress: 40 pts<br/>
                       - Meta data accuracy: 20 pts
                     </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {deals.map(deal => {
                  const score = computeHealthScore(deal);
                  return (
                    <div key={deal.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group hover:border-white/20 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="relative w-10 h-10">
                           <svg className="w-full h-full transform -rotate-90">
                             <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/5" />
                             <motion.circle 
                               cx="20" cy="20" r="18" 
                               stroke="currentColor" strokeWidth="2" fill="transparent" 
                               strokeDasharray={113}
                               initial={{ strokeDashoffset: 113 }}
                               animate={{ strokeDashoffset: 113 - (113 * score) / 100 }}
                               className={cn(score >= 80 ? "text-green-500" : score >= 50 ? "text-gold" : "text-red-500")}
                             />
                           </svg>
                           <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black">{score}</span>
                        </div>
                        <div>
                          <p className="text-sm font-serif font-bold group-hover:text-gold transition-colors">{deal.brand_name}</p>
                          <p className="text-[10px] text-white/30 uppercase tracking-widest">{deal.deliverable}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-white">₹{(deal.amount / 1000).toFixed(0)}k</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-tight">{format(new Date(deal.deadline), 'MMM d')}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
           </div>

           {/* CHANNEL COMPARISON */}
           <div className="p-8 bg-zinc-900 border border-white/5 rounded-[2.5rem]">
              <h3 className="text-xl font-serif font-bold mb-6">Channel Performance</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Channel</th>
                      <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Value</th>
                      <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Avg Size</th>
                      <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {channels.map(ch => {
                      const chDeals = deals.filter(d => d.channel_id === ch.id);
                      const totalValue = chDeals.reduce((acc, d) => acc + d.amount, 0);
                      const rate = (chDeals.filter(d => d.status === 'paid').length / chDeals.length * 100) || 0;
                      return (
                        <tr key={ch.id}>
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black" style={{ backgroundColor: ch.color }}>{ch.name.charAt(0)}</div>
                              <span className="text-sm font-bold">{ch.name}</span>
                            </div>
                          </td>
                          <td className="py-4 text-gold font-serif font-bold">₹{(totalValue / 1000).toFixed(0)}k</td>
                          <td className="py-4 text-xs text-white/40">₹{((totalValue / (chDeals.length || 1)) / 1000).toFixed(1)}k</td>
                          <td className="py-4">
                             <div className="flex items-center gap-2">
                               <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden min-w-[40px]">
                                 <div className="h-full bg-green-500" style={{ width: `${rate}%` }} />
                               </div>
                               <span className="text-[10px] font-bold">{rate.toFixed(0)}%</span>
                             </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
           </div>
        </div>

        {/* SIDEBAR: CRITICAL & RANKINGS */}
        <div className="space-y-8">
           {/* Critical Alerts */}
           {criticalDeals.length > 0 && (
             <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-3xl">
                <div className="flex items-center gap-2 text-red-500 mb-4">
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-xs font-black uppercase tracking-widest">Immediate Attention</span>
                </div>
                <div className="space-y-3">
                  {criticalDeals.map(d => (
                    <div key={d.id} className="flex justify-between items-center text-xs p-3 bg-red-500/10 rounded-xl">
                      <span className="font-bold">{d.brand_name}</span>
                      <span className="text-red-400 font-serif">₹{(d.amount / 1000).toFixed(0)}k</span>
                    </div>
                  ))}
                </div>
             </div>
           )}

           {/* BRAND RANKINGS */}
           <div className="p-8 bg-white/5 border border-white/5 rounded-[2.5rem]">
              <h3 className="text-xl font-serif font-bold mb-6">Partner Rankings</h3>
              <div className="space-y-6">
                {Object.entries(deals.reduce((acc: Record<string, number>, d: Deal) => {
                  acc[d.brand_name] = (acc[d.brand_name] || 0) + d.amount;
                  return acc;
                }, {} as Record<string, number>))
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([brand, value], i) => (
                    <div key={brand} className="flex items-center gap-4">
                      <span className="text-2xl font-serif font-black text-white/10">{i + 1}</span>
                      <div className="flex-1">
                        <p className="text-sm font-serif font-bold">{brand}</p>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest">
                          {deals.filter(d => d.brand_name === brand).length} Deals
                        </p>
                      </div>
                      <span className="text-xs font-black text-gold">₹{(value / 1000).toFixed(0)}k</span>
                    </div>
                  ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
