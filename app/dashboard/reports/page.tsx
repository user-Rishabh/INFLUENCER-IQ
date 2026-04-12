'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertCircle, 
  Download,
  Zap,
  Globe,
  Activity,
  Award
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid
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

  if (isLoading) return (
    <div className="space-y-12 pb-24 px-4 animate-pulse">
      <div className="h-80 bg-muted/20 rounded-[3rem] border border-border/50" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="h-96 bg-muted/10 rounded-[3rem] col-span-2" />
        <div className="h-96 bg-muted/10 rounded-[3rem]" />
      </div>
    </div>
  );

  const handleExport = () => {
    const headers = ['Brand', 'Deliverable', 'Amount', 'Deadline', 'Status'];
    const csvData = deals.map(d => [
      d.brand_name,
      d.deliverable,
      d.amount,
      format(new Date(d.deadline), 'yyyy-MM-dd'),
      d.status
    ]);
    
    const csvContent = [headers, ...csvData].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `InfluencerIQ_Protocol_Export_${format(new Date(), 'yyyyMMdd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-12 pb-24 px-4 overflow-x-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
           <div className="flex items-center gap-3 text-primary mb-4">
             <div className="p-2 bg-primary/10 rounded-lg shadow-inner">
               <Zap className="h-5 w-5 fill-primary animate-pulse" />
             </div>
             <span className="text-[11px] font-black uppercase tracking-[0.4em]">Decision Intelligence</span>
           </div>
          <h1 className="text-5xl font-serif font-black text-foreground tracking-tight leading-tight">Executive<br />Protocol Audit</h1>
        </div>
        <button 
          onClick={handleExport}
          className="group relative flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-2xl shadow-primary/30 text-[11px] uppercase tracking-widest overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
          <Download className="h-4 w-4" />
          Secure Protocol Export
        </button>
      </div>

      {/* REVENUE FORECAST */}
      <div className="p-10 bg-card border border-border rounded-[3.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative overflow-hidden backdrop-blur-3xl">
        <div className="flex flex-col md:flex-row justify-between items-start mb-14 gap-6">
            <div>
               <h3 className="text-3xl font-serif font-black tracking-tight mb-2">Quarterly Revenue Matrix</h3>
               <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/30">Fiscal Quarter Q2 | Global Forecast Protocol</p>
            </div>
           <div className="flex gap-8">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">Execution Confirmed</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(197,160,89,0.4)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">High-Probability</span>
              </div>
           </div>
        </div>
        
        <div className="h-[350px] w-full mb-14">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground) / 0.1)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '32px', boxShadow: '0 32px 64px -16px rgba(0,0,0,0.15)', padding: '24px' }}
                itemStyle={{ fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em' }}
              />
              <Area type="monotone" dataKey="potential" stroke="#a855f7" strokeWidth={4} strokeDasharray="12 12" fill="transparent" />
              <Area type="monotone" dataKey="likely" stroke="hsl(var(--primary))" strokeWidth={4} fill="hsl(var(--primary))" fillOpacity={0.04} />
              <Area type="monotone" dataKey="confirmed" stroke="#22c55e" strokeWidth={4} fill="#22c55e" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
           {[
             { label: 'Asset Confirmed', value: forecastData.reduce((acc, d) => acc + d.rawConfirmed, 0), color: 'text-green-500/80', icon: Award },
             { label: 'Pipeline Velocity', value: forecastData.reduce((acc, d) => acc + d.rawLikely, 0), color: 'text-primary', icon: Activity },
             { label: 'Strategic Reach', value: forecastData.reduce((acc, d) => acc + d.rawPotential, 0), color: 'text-purple-500/80', icon: Globe },
             { label: 'Gross Potential', value: forecastData.reduce((acc, d) => acc + d.rawConfirmed + d.rawLikely + d.rawPotential, 0), color: 'text-foreground', icon: Zap },
           ].map((stat, i) => (
             <div key={i} className="p-8 bg-muted/20 rounded-[2.5rem] border border-border/30 group hover:border-primary/30 transition-all duration-500 relative overflow-hidden">
                <stat.icon className="absolute top-0 right-0 p-6 h-20 w-20 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity" />
               <p className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 mb-3 group-hover:text-primary transition-colors">{stat.label}</p>
               <p className={cn("text-4xl font-serif font-black tracking-tight", stat.color)}>₹{(stat.value / 1000).toFixed(0)}k</p>
             </div>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
           {/* ENGAGEMENT SCORING */}
           <div className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h3 className="text-3xl font-serif font-black tracking-tight">Collaboration Integrity</h3>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/30 mt-1">Real-time engagement telemetry</p>
                </div>
              </div>

              <div className="space-y-6 max-h-[650px] overflow-y-auto pr-6 custom-scrollbar">
                {deals.map(deal => {
                  const score = computeHealthScore(deal);
                  return (
                    <div key={deal.id} className="p-7 bg-muted/20 border border-border/20 rounded-[2rem] flex items-center justify-between group hover:border-primary/40 transition-all duration-500 shadow-sm">
                      <div className="flex items-center gap-7">
                        <div className="relative w-14 h-14 transition-transform group-hover:scale-110">
                           <svg className="w-full h-full transform -rotate-90">
                             <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="5" fill="transparent" className="text-muted/20" />
                             <motion.circle 
                                cx="28" cy="28" r="24" 
                                stroke="currentColor" strokeWidth="5" fill="transparent" 
                                strokeDasharray={151}
                                initial={{ strokeDashoffset: 151 }}
                                animate={{ strokeDashoffset: 151 - (151 * score) / 100 }}
                                transition={{ duration: 1.5, type: "spring" }}
                                className={cn(score >= 80 ? "text-green-500/70 shadow-[0_0_15px_rgba(34,197,94,0.4)]" : score >= 50 ? "text-primary/70" : "text-red-500/70")}
                             />
                           </svg>
                           <span className="absolute inset-0 flex items-center justify-center text-[11px] font-black text-foreground/80">{score}</span>
                        </div>
                        <div>
                          <p className="text-2xl font-serif font-black group-hover:text-primary transition-colors tracking-tight leading-tight">{deal.brand_name}</p>
                          <p className="text-[10px] text-muted-foreground/40 font-black tracking-[0.2em] uppercase mt-1">{deal.deliverable}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-serif font-black text-foreground/90 tracking-tight">₹{(deal.amount / 1000).toFixed(0)}k</p>
                        <p className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/30 mt-2">{format(new Date(deal.deadline), 'MMM d, yyyy')}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
           </div>

           {/* VERTICALS TABLE */}
           <div className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl overflow-hidden">
              <h3 className="text-3xl font-serif font-black tracking-tight mb-12">Asset Performance Verticals</h3>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border/30">
                      <th className="pb-8 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/40">Market Intersection</th>
                      <th className="pb-8 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 text-right">Aggregate Valuation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/10">
                    {channels.map(ch => {
                      const chDeals = deals.filter(d => d.channel_id === ch.id);
                      const totalValue = chDeals.reduce((acc, d) => acc + d.amount, 0);
                      return (
                        <tr key={ch.id} className="group hover:bg-muted/30 transition-all duration-500">
                          <td className="py-8">
                            <div className="flex items-center gap-5">
                              <div className="w-14 h-14 rounded-[1.25rem] flex items-center justify-center font-black shadow-xl text-primary bg-muted group-hover:rotate-6 transition-all" style={{ backgroundColor: `${ch.color}15`, border: `1px solid ${ch.color}25` }}>{ch.name.charAt(0)}</div>
                              <div>
                                 <span className="text-2xl font-serif font-black tracking-tight">{ch.name}</span>
                                 <p className="text-[10px] text-muted-foreground/40 font-black uppercase tracking-widest">{ch.platform}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-8 text-primary font-serif font-black text-4xl text-right tracking-tight">₹{(totalValue / 1000).toFixed(0)}k</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
           </div>
        </div>

        <div className="space-y-12">
           {/* RISK AUDIT */}
           {criticalDeals.length > 0 && (
             <div className="p-10 bg-red-500/[0.03] border border-red-500/10 rounded-[3rem] shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-4 text-red-500/80 mb-10">
                  <div className="p-3 bg-red-500/10 rounded-2xl shadow-inner">
                    <AlertCircle className="h-6 w-6" />
                  </div>
                  <span className="text-[12px] font-black uppercase tracking-[0.4em]">Critical Risk Protocol</span>
                </div>
                <div className="space-y-5">
                  {criticalDeals.map(d => (
                    <div key={d.id} className="flex flex-col gap-2 p-6 bg-card border border-red-500/10 rounded-3xl hover:bg-red-500/[0.05] transition-all cursor-pointer shadow-sm group">
                      <span className="text-[10px] font-black uppercase tracking-widest text-red-500/50 group-hover:text-red-500 transition-colors">Risk Level Moderate</span>
                      <div className="flex justify-between items-center">
                         <span className="font-serif font-black text-xl tracking-tight leading-tight">{d.brand_name}</span>
                         <span className="text-red-500 font-serif font-black text-2xl">₹{(d.amount / 1000).toFixed(0)}k</span>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
           )}

           {/* RANKINGS */}
           <div className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl">
              <h3 className="text-3xl font-serif font-black tracking-tight mb-12">Market Dominance</h3>
              <div className="space-y-10 px-2">
                {Object.entries(deals.reduce((acc: Record<string, number>, d: Deal) => {
                  acc[d.brand_name] = (acc[d.brand_name] || 0) + d.amount;
                  return acc;
                }, {} as Record<string, number>))
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([brand, value], i) => (
                    <div key={brand} className="flex items-center gap-7 group">
                      <span className="text-5xl font-serif font-black text-muted/20 group-hover:text-primary transition-all duration-500 leading-none">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-2xl font-serif font-black truncate tracking-tight group-hover:text-primary transition-colors">{brand}</p>
                        <p className="text-[10px] text-muted-foreground/30 font-black uppercase tracking-[0.2em] mt-1.5 leading-none">
                          {deals.filter(d => d.brand_name === brand).length} Global Collaborations
                        </p>
                      </div>
                      <span className="text-sm font-black text-primary/80 font-inter">₹{(value / 1000).toFixed(0)}k</span>
                    </div>
                  ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
