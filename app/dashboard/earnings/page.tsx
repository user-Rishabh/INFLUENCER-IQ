'use client';

<<<<<<< HEAD
import { useState, useEffect } from 'react';
import { 
  Download,
  TrendingUp,
  CreditCard,
  Target,
  BarChart3,
  Search,
  PieChart as PieIcon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  CartesianGrid
} from 'recharts';
=======
import { useState, useEffect, useRef } from 'react';
import {
  Download, TrendingUp, CreditCard, Target, BarChart3, PieChart as PieIcon,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid,
} from 'recharts';
import { motion, useInView } from 'framer-motion';
>>>>>>> master
import { getDeals } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, isSameMonth } from 'date-fns';
import { useChannel } from '@/lib/context/ChannelContext';

const STATUS_COLORS = {
<<<<<<< HEAD
  pitched: '#3b82f6',
  negotiating: '#f59e0b',
  live: '#D4AF37',
  paid: '#22c55e',
=======
  pitched: '#6366f1',
  negotiating: '#F5C842',
  live: '#22c55e',
  paid: '#94a3b8',
};

/* ── Animated count-up number ─────────────────── */
function CountUp({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    if (end === 0) { setDisplay(0); return; }
    const duration = 1200;
    const step = duration / 60;
    const increment = end / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setDisplay(end); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}{display.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.4, delay: i * 0.09, ease: 'easeOut' },
  }),
>>>>>>> master
};

export default function EarningsPage() {
  const { selectedChannel } = useChannel();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

<<<<<<< HEAD
  async function fetchData() {
    try {
      const data = await getDeals();
      setDeals(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  // Filter deals based on selected channel
  const filteredDeals = selectedChannel 
    ? deals.filter(d => d.channel_id === selectedChannel.id) 
    : deals;

  const totalEarned = filteredDeals.filter(d => d.status === 'paid').reduce((acc, d) => acc + d.amount, 0);
  const pendingPayout = filteredDeals.filter(d => ['live', 'negotiating'].includes(d.status)).reduce((acc, d) => acc + d.amount, 0);
  const thisMonthDeals = filteredDeals.filter(d => isSameMonth(new Date(d.created_at), new Date())).reduce((acc, d) => acc + d.amount, 0);
  
=======
  useEffect(() => {
    getDeals()
      .then(setDeals)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const filteredDeals = selectedChannel
    ? deals.filter(d => d.channel_id === selectedChannel.id)
    : deals;

  const totalEarned = filteredDeals.filter(d => d.status === 'paid').reduce((a, d) => a + d.amount, 0);
  const pendingPayout = filteredDeals.filter(d => ['live', 'negotiating'].includes(d.status)).reduce((a, d) => a + d.amount, 0);
  const thisMonth = filteredDeals.filter(d => isSameMonth(new Date(d.created_at), new Date())).reduce((a, d) => a + d.amount, 0);

>>>>>>> master
  const brandValueMap: Record<string, number> = {};
  filteredDeals.forEach(d => {
    brandValueMap[d.brand_name] = (brandValueMap[d.brand_name] || 0) + d.amount;
  });
  const bestBrand = Object.entries(brandValueMap).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  const metrics = [
<<<<<<< HEAD
    { label: 'Total Earned', value: `₹${(totalEarned / 1000).toFixed(1)}k`, color: 'text-primary', icon: CreditCard },
    { label: 'Pending Payout', value: `₹${(pendingPayout / 1000).toFixed(1)}k`, color: 'text-amber-500', icon: TrendingUp },
    { label: 'This Month', value: `₹${(thisMonthDeals / 1000).toFixed(1)}k`, color: 'text-green-500', icon: Target },
    { label: 'Best Brand', value: bestBrand, color: 'text-purple-500', icon: BarChart3 },
  ];

  // Prepare Chart Data
  const monthlyData = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const monthName = format(d, 'MMM');
    const value = filteredDeals
      .filter(deal => deal.status === 'paid' && isSameMonth(new Date(deal.deadline), d))
      .reduce((acc, deal) => acc + deal.amount, 0);
    return { name: monthName, value };
  });

  const dealBreakdown = Object.entries(STATUS_COLORS).map(([status, color]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: filteredDeals.filter(d => d.status === status).length,
    color
  })).filter(d => d.value > 0);

  const brandSummary = Object.entries(brandValueMap).map(([brand, total]) => {
    const brandDeals = filteredDeals.filter(d => d.brand_name === brand);
    return {
      name: brand,
      count: brandDeals.length,
      value: total,
    };
  }).sort((a, b) => b.value - a.value);

  const handleExport = () => {
    const headers = ['Entity', 'Activation Volume', 'LTV Valuation'];
    const csvData = brandSummary.map(b => [
      b.name,
      `${b.count} Campaigns`,
      `₹${(b.value / 1000).toFixed(1)}k`
    ]);
    
    const csvContent = [headers, ...csvData].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `InfluencerIQ_Fiscal_Export_${format(new Date(), 'yyyyMMdd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) return (
    <div className="animate-pulse space-y-12 pb-24 px-4 font-outfit">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-44 bg-muted/20 rounded-[3rem] border border-border/40" />)}
      </div>
      <div className="h-96 bg-muted/10 rounded-[3rem] border border-border/30" />
    </div>
  );

  return (
    <div className="space-y-12 pb-24 px-4 overflow-x-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <div className="flex items-center gap-2 text-primary mb-3">
             <div className="p-1 px-2 bg-primary/10 rounded-lg">
                <Search className="h-3 w-3" />
             </div>
             <span className="text-[11px] font-black uppercase tracking-[0.4em]">Revenue Intelligence {selectedChannel && `| ${selectedChannel.name}`}</span>
           </div>
          <h1 className="text-5xl font-serif font-black text-foreground tracking-tight leading-tight">Financial<br />Performance</h1>
        </div>
        <button 
          onClick={handleExport}
          className="group relative flex items-center gap-4 px-10 py-5 bg-primary text-primary-foreground font-black uppercase tracking-widest text-[11px] rounded-2xl hover:opacity-90 transition-all shadow-2xl shadow-primary/20 overflow-hidden active:scale-95"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
          <Download className="h-4 w-4" />
          Fiscal Export
        </button>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((m, i) => (
          <div key={i} className="relative p-10 bg-card/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] group hover:border-primary/20 transition-all duration-500 overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.06] transition-opacity">
               <m.icon className="h-24 w-24" />
             </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 mb-6 group-hover:text-primary transition-colors">{m.label}</p>
            <div className={cn("text-5xl font-serif font-black tracking-tighter truncate", m.color)}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* MONTHLY CHART */}
        <div className="p-10 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-12">
             <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Revenue Trajectory</h3>
             <BarChart3 className="h-5 w-5 text-muted-foreground/20" />
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground) / 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--primary) / 0.05)' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '32px', border: '1px solid hsl(var(--border))', fontSize: '11px', fontWeight: '900', boxShadow: '0 32px 64px -16px rgba(0,0,0,0.2)', textTransform: 'uppercase', letterSpacing: '0.15em' }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="p-10 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3.5rem] shadow-2xl flex flex-col items-center relative overflow-hidden">
          <div className="w-full flex justify-between items-start mb-12">
             <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Portfolio Matrix</h3>
             <PieIcon className="h-5 w-5 text-muted-foreground/20" />
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dealBreakdown}
                  innerRadius={85}
                  outerRadius={115}
                  paddingAngle={10}
                  dataKey="value"
                  stroke="none"
                >
                  {dealBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '24px', border: '1px solid hsl(var(--border))', fontSize: '10px', fontWeight: 'black', textTransform: 'uppercase' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-10 mt-10 flex-wrap justify-center px-6">
            {dealBreakdown.map(item => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shadow-[0_0_12px_rgba(0,0,0,0.1)]" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BRAND TABLE */}
      <div className="p-12 bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3.5rem] shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-16 opacity-[0.02] pointer-events-none">
          <TrendingUp className="h-64 w-64" />
        </div>
        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 mb-14">High-Yield Strategic Partnerships</h3>
        <div className="overflow-x-auto custom-scrollbar">
          {brandSummary.length > 0 ? (
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="border-b border-border/20">
                  <th className="pb-10 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Partner Entity</th>
                  <th className="pb-10 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Activation Volume</th>
                  <th className="pb-10 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 text-right">LTV Valuation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10">
                {brandSummary.slice(0, 8).map(brand => (
                  <tr key={brand.name} className="group hover:bg-muted/30 transition-all duration-500">
                    <td className="py-10">
                       <div className="flex items-center gap-6">
                          <div className="w-14 h-14 rounded-3xl bg-primary/10 flex items-center justify-center font-black text-3xl text-primary shadow-inner">
                            {brand.name.charAt(0)}
                          </div>
                          <span className="font-serif font-black text-3xl text-foreground group-hover:text-primary transition-all tracking-tight leading-tight">{brand.name}</span>
                       </div>
                    </td>
                    <td className="py-10">
                       <span className="px-5 py-2.5 bg-muted/20 rounded-2xl text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 border border-border/20 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all">
                         {brand.count} Global Campaigns
                       </span>
                    </td>
                    <td className="py-10 text-right font-serif font-black text-5xl text-primary/90 tracking-tighter">₹{(brand.value / 1000).toFixed(0)}k</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-20 flex flex-col items-center">
               <div className="w-24 h-24 bg-muted/20 border-2 border-dashed border-border/60 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner group transition-all">
                  <BarChart3 className="h-10 w-10 text-muted-foreground/20 group-hover:scale-110 transition-transform" />
               </div>
               <p className="text-sm text-muted-foreground/60 font-black uppercase tracking-[0.2em]">Node Idle: No revenue data captured</p>
            </div>
          )}
        </div>
      </div>
=======
    { label: 'Total Earned', rawValue: totalEarned / 1000, prefix: '₹', suffix: 'k', color: '#C49A0A', bg: 'bg-yellow-50', border: 'border-yellow-200', icon: CreditCard },
    { label: 'Pending Payout', rawValue: pendingPayout / 1000, prefix: '₹', suffix: 'k', color: '#E85D5D', bg: 'bg-red-50', border: 'border-red-200', icon: TrendingUp },
    { label: 'This Month', rawValue: thisMonth / 1000, prefix: '₹', suffix: 'k', color: '#22c55e', bg: 'bg-green-50', border: 'border-green-200', icon: Target },
    { label: 'Best Brand', rawValue: -1, prefix: '', suffix: bestBrand, color: '#6366f1', bg: 'bg-indigo-50', border: 'border-indigo-200', icon: BarChart3 },
  ];

  const monthlyData = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const value = filteredDeals
      .filter(deal => deal.status === 'paid' && isSameMonth(new Date(deal.deadline), d))
      .reduce((a, deal) => a + deal.amount, 0);
    return { name: format(d, 'MMM'), value };
  });

  const dealBreakdown = Object.entries(STATUS_COLORS)
    .map(([status, color]) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: filteredDeals.filter(d => d.status === status).length,
      color,
    }))
    .filter(d => d.value > 0);

  const brandSummary = Object.entries(brandValueMap)
    .map(([brand, total]) => ({
      name: brand,
      count: filteredDeals.filter(d => d.brand_name === brand).length,
      value: total,
    }))
    .sort((a, b) => b.value - a.value);

  const handleExport = () => {
    const headers = ['Brand', 'Campaigns', 'Total Value'];
    const rows = brandSummary.map(b => [b.name, b.count, `₹${(b.value / 1000).toFixed(1)}k`]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `InfluencerIQ_Earnings_${format(new Date(), 'yyyyMMdd')}.csv`;
    a.click();
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-28 bg-white rounded-2xl border border-[#E8DDD0]" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="h-72 bg-white rounded-2xl border border-[#E8DDD0]" />
          <div className="h-72 bg-white rounded-2xl border border-[#E8DDD0]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#1A1A2E] mb-1">Earnings</h1>
          <p className="text-sm text-[#1A1A2E]/50 font-medium">
            Revenue intelligence{selectedChannel && ` · ${selectedChannel.name}`}
          </p>
        </div>
        <button
          onClick={handleExport}
          className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A2E] text-white text-sm font-bold rounded-xl shadow-md hover:scale-[1.03] active:scale-95 transition-all duration-150"
        >
          <div className="absolute inset-0 bg-[#F5C842]/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className={cn(
              'relative p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 overflow-hidden',
              m.border
            )}
          >
            <div className={cn('absolute top-3 right-3 p-2 rounded-xl opacity-80', m.bg)}>
              <m.icon className="h-4 w-4" style={{ color: m.color }} />
            </div>
            <p className="text-xs font-semibold text-[#1A1A2E]/40 uppercase tracking-wider mb-3">{m.label}</p>
            <div className="text-2xl font-black" style={{ color: m.color }}>
              {m.rawValue >= 0 ? (
                <CountUp value={Math.round(m.rawValue * 10) / 10} prefix={m.prefix} suffix={m.suffix} />
              ) : (
                <span className="text-lg">{bestBrand}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Bar chart — 3 cols */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 bg-white rounded-2xl border border-[#E8DDD0] p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-black text-[#1A1A2E] text-sm">Revenue Trajectory</h3>
              <p className="text-xs text-[#1A1A2E]/40 font-medium mt-0.5">Last 6 months · Paid deals</p>
            </div>
            <BarChart3 className="h-4 w-4 text-[#1A1A2E]/20" />
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F5F0EB" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#1A1A2E80' }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#1A1A2E80' }}
                />
                <Tooltip
                  cursor={{ fill: '#F5C84215' }}
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: 12,
                    border: '1px solid #E8DDD0',
                    fontSize: 12,
                    fontWeight: 700,
                    boxShadow: '0 8px 30px rgba(26,26,46,0.1)',
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#F5C842"
                  radius={[6, 6, 0, 0]}
                  barSize={32}
                  isAnimationActive
                  animationDuration={1200}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Donut chart — 2 cols */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-[#E8DDD0] p-6 shadow-sm flex flex-col"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-black text-[#1A1A2E] text-sm">Deal Breakdown</h3>
              <p className="text-xs text-[#1A1A2E]/40 font-medium mt-0.5">By status</p>
            </div>
            <PieIcon className="h-4 w-4 text-[#1A1A2E]/20" />
          </div>
          <div className="flex-1 min-h-[160px]">
            {dealBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dealBreakdown}
                    innerRadius="55%"
                    outerRadius="80%"
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    isAnimationActive
                    animationDuration={1000}
                  >
                    {dealBreakdown.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      borderRadius: 12,
                      border: '1px solid #E8DDD0',
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-[#1A1A2E]/30 font-semibold">
                No data yet
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-3 pt-3 border-t border-[#F5F0EB]">
            {dealBreakdown.map(item => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-bold text-[#1A1A2E]/50 uppercase tracking-wide">
                  {item.name} ({item.value})
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* BRAND TABLE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl border border-[#E8DDD0] shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-[#F5F0EB]">
          <h3 className="font-black text-[#1A1A2E] text-sm">Brand Partnerships</h3>
          <p className="text-xs text-[#1A1A2E]/40 font-medium mt-0.5">Ranked by total value</p>
        </div>
        {brandSummary.length > 0 ? (
          <div className="divide-y divide-[#F5F0EB]">
            {brandSummary.slice(0, 8).map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
                className="flex items-center justify-between px-6 py-4 hover:bg-[#F5F0EB]/60 transition-colors duration-100 group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-black text-[#1A1A2E]/10 group-hover:text-[#F5C842] transition-colors w-6 text-center">
                    {i + 1}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#F5C842]/15 border border-[#F5C842]/30 flex items-center justify-center font-black text-[#C49A0A] text-sm">
                    {brand.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-[#1A1A2E] text-sm group-hover:text-[#C49A0A] transition-colors">
                      {brand.name}
                    </p>
                    <p className="text-xs text-[#1A1A2E]/40 font-medium">{brand.count} campaign{brand.count !== 1 && 's'}</p>
                  </div>
                </div>
                <span className="font-black text-[#C49A0A] text-lg">
                  ₹{(brand.value / 1000).toFixed(0)}k
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <BarChart3 className="h-10 w-10 text-[#1A1A2E]/10 mx-auto mb-3" />
            <p className="text-sm text-[#1A1A2E]/30 font-semibold">No revenue data yet</p>
          </div>
        )}
      </motion.div>
>>>>>>> master
    </div>
  );
}
