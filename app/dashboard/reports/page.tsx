'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertCircle, 
  Download,
  Zap,
  Globe,
  Activity,
  Award,
  Search,
  PieChart as PieIcon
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
import { useChannel } from '@/lib/context/ChannelContext';

export default function ReportsPage() {
  const { selectedChannel } = useChannel();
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

  // Filter deals based on selected channel
  const filteredDeals = selectedChannel 
    ? deals.filter(d => d.channel_id === selectedChannel.id) 
    : deals;

  const months = [0, 1, 2].map(i => addMonths(new Date(), i));
  const forecastData = months.map(m => {
    const monthName = format(m, 'MMM yyyy');
    const confirmed = filteredDeals.filter(d => d.status === 'paid' && format(new Date(d.deadline), 'MMM yyyy') === monthName).reduce((acc, d) => acc + d.amount, 0);
    const likely = filteredDeals.filter(d => d.status === 'live' && format(new Date(d.deadline), 'MMM yyyy') === monthName).reduce((acc, d) => acc + d.amount, 0);
    const potential = filteredDeals.filter(d => ['negotiating', 'pitched'].includes(d.status) && format(new Date(d.deadline), 'MMM yyyy') === monthName).reduce((acc, d) => acc + d.amount, 0);
    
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

  const criticalDeals = filteredDeals.filter(d => computeHealthScore(d) < 50);

  if (isLoading) return (
    <div className="space-y-12 pb-24 px-4 animate-pulse">
      <div className="h-20 w-1/3 bg-muted/20 rounded-3xl" />
      <div className="h-80 bg-muted/20 rounded-[3rem] border border-border/50" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="h-96 bg-muted/10 rounded-[3rem] col-span-2" />
        <div className="h-96 bg-muted/10 rounded-[3rem]" />
      </div>
    </div>
  );

  const handleExport = () => {
    const headers = ['Brand', 'Deliverable', 'Amount', 'Deadline', 'Status'];
    const csvData = filteredDeals.map(d => [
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
    <div className="space-y-12 pb-24 px-4 overflow-x-hidden pt-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-3">
           <div className="flex items-center gap-3 text-primary mb-2">
             <div className="p-1 px-2 bg-primary/10 rounded-lg">
                <Search className="h-3 w-3" />
             </div>
             <span className="text-[11px] font-black uppercase tracking-[0.4em]">Decision Intelligence {selectedChannel && `| ${selectedChannel.name}`}</span>
           </div>
          <h1 className="text-5xl font-serif font-black text-foreground tracking-tight leading-tight">Executive<br />Protocol Audit</h1>
        </div>
        <button 
          onClick={handleExport}
          className="group relative flex items-center gap-4 px-12 py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-2xl shadow-primary/30 text-[11px] uppercase tracking-widest overflow-hidden active:scale-95"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
          <Download className="h-4 w-4" />
          Secure Protocol Export
        </button>
      </div>

      {/* REVENUE FORECAST */}
      <div className="p-12 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start mb-14 gap-6">
            <div>
               <h3 className="text-4xl font-serif font-black tracking-tighter mb-2">Quarterly Revenue Matrix</h3>
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/30">Fiscal Quarter Q2 | {selectedChannel ? selectedChannel.name : 'Global'} Forecast Protocol</p>
            </div>
           <div className="flex gap-10">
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
        
        <div className="h-[400px] w-full mb-14">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground) / 0.1)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '32px', boxShadow: '0 32px 64px -16px rgba(0,0,0,0.3)', padding: '24px' }}
                itemStyle={{ fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em' }}
              />
              <Area type="monotone" dataKey="potential" stroke="#a855f7" strokeWidth={4} strokeDasharray="12 12" fill="transparent" />
              <Area type="monotone" dataKey="likely" stroke="hsl(var(--primary))" strokeWidth={4} fill="hsl(var(--primary))" fillOpacity={0.04} />
              <Area type="monotone" dataKey="confirmed" stroke="#22c55e" strokeWidth={4} fill="#22c55e" fillOpacity={0.08} />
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
             <div key={i} className="p-10 bg-muted/[0.03] rounded-[3rem] border border-border/40 group hover:border-primary/30 transition-all duration-500 relative overflow-hidden shadow-sm">
                <stat.icon className="absolute top-0 right-0 p-8 h-24 w-24 opacity-[0.02] group-hover:opacity-[0.06] transition-opacity" />
               <p className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 mb-4 group-hover:text-primary transition-colors">{stat.label}</p>
               <p className={cn("text-5xl font-serif font-black tracking-tighter", stat.color)}>₹{(stat.value / 1000).toFixed(0)}k</p>
             </div>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
           {/* ENGAGEMENT SCORING */}
           <div className="p-12 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
              <div className="flex justify-between items-start mb-14 relative z-10">
                <div>
                  <h3 className="text-4xl font-serif font-black tracking-tighter">Collaboration Integrity</h3>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/30 mt-2">Real-time engagement telemetry</p>
                </div>
                <Activity className="h-6 w-6 text-primary/40 animate-pulse" />
              </div>

              <div className="space-y-6 max-h-[700px] overflow-y-auto pr-6 custom-scrollbar relative z-10">
                {filteredDeals.length > 0 ? (
                  filteredDeals.map(deal => {
                    const score = computeHealthScore(deal);
                    return (
                      <div key={deal.id} className="p-8 bg-muted/[0.03] border border-border/40 rounded-[2.5rem] flex items-center justify-between group hover:border-primary/40 transition-all duration-500 shadow-xl">
                        <div className="flex items-center gap-8">
                          <div className="relative w-16 h-16 transition-transform group-hover:scale-110">
                             <svg className="w-full h-full transform -rotate-90">
                               <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-muted/10" />
                               <motion.circle 
                                  cx="32" cy="32" r="28" 
                                  stroke="currentColor" strokeWidth="4" fill="transparent" 
                                  strokeDasharray={175}
                                  initial={{ strokeDashoffset: 175 }}
                                  animate={{ strokeDashoffset: 175 - (175 * score) / 100 }}
                                  transition={{ duration: 1.5, type: "spring" }}
                                  className={cn(score >= 80 ? "text-green-500/80" : score >= 50 ? "text-primary/80" : "text-red-500/80")}
                               />
                             </svg>
                             <span className="absolute inset-0 flex items-center justify-center text-[12px] font-black text-foreground/80">{score}</span>
                          </div>
                          <div>
                            <p className="text-3xl font-serif font-black group-hover:text-primary transition-colors tracking-tight leading-tight">{deal.brand_name}</p>
                            <p className="text-[10px] text-muted-foreground/40 font-black tracking-[0.2em] uppercase mt-2">{deal.deliverable}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-serif font-black text-foreground/90 tracking-tight">₹{(deal.amount / 1000).toFixed(0)}k</p>
                          <p className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/30 mt-3">{format(new Date(deal.deadline), 'MMM d, yyyy')}</p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-20 flex flex-col items-center">
                    <Search className="h-12 w-12 text-muted-foreground/20 mb-6" />
                    <p className="text-sm text-muted-foreground/40 font-black uppercase tracking-widest">No Node Intelligence Observed</p>
                  </div>
                )}
              </div>
           </div>
        </div>

        <div className="space-y-12">
           {/* RISK AUDIT */}
           {criticalDeals.length > 0 && (
             <div className="p-12 bg-red-500/5 border border-red-500/20 rounded-[3.5rem] shadow-2xl backdrop-blur-3xl lg:sticky lg:top-24">
                <div className="flex items-center gap-5 text-red-500/80 mb-12">
                  <div className="p-3 bg-red-500/10 rounded-2xl shadow-inner">
                    <AlertCircle className="h-7 w-7" />
                  </div>
                  <span className="text-[13px] font-black uppercase tracking-[0.4em]">Risk Tier Critical</span>
                </div>
                <div className="space-y-6">
                  {criticalDeals.map(d => (
                    <div key={d.id} className="flex flex-col gap-3 p-8 bg-card/60 border border-red-500/20 rounded-[2.5rem] hover:bg-red-500/[0.08] transition-all cursor-pointer shadow-xl group">
                      <span className="text-[10px] font-black uppercase tracking-widest text-red-500/50 group-hover:text-red-500 transition-colors">Protocol Deviation Identified</span>
                      <div className="flex justify-between items-center">
                         <span className="font-serif font-black text-2xl tracking-tight leading-tight">{d.brand_name}</span>
                         <span className="text-red-500 font-serif font-black text-2xl">₹{(d.amount / 1000).toFixed(0)}k</span>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
           )}

           {/* RANKINGS */}
           <div className="p-12 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none">
                  <Award className="h-40 w-40" />
               </div>
              <h3 className="text-4xl font-serif font-black tracking-tighter mb-14 relative z-10">Market Dominance</h3>
              <div className="space-y-12 px-2 relative z-10">
                {Object.entries(filteredDeals.reduce((acc: Record<string, number>, d: Deal) => {
                  acc[d.brand_name] = (acc[d.brand_name] || 0) + d.amount;
                  return acc;
                }, {} as Record<string, number>))
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 6)
                  .map(([brand, value], i) => (
                    <div key={brand} className="flex items-center gap-8 group">
                      <span className="text-6xl font-serif font-black text-muted/10 group-hover:text-primary transition-all duration-500 leading-none">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-2xl font-serif font-black truncate tracking-tight group-hover:text-primary transition-colors uppercase leading-tight">{brand}</p>
                        <p className="text-[10px] text-muted-foreground/30 font-black uppercase tracking-[0.2em] mt-2 leading-none">
                          {filteredDeals.filter(d => d.brand_name === brand).length} Global Collaborations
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
