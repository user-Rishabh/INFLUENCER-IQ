'use client';

import { useState, useEffect } from 'react';
import { 
  Download,
  TrendingUp,
  CreditCard,
  Target,
  BarChart3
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
import { getDeals } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, isSameMonth } from 'date-fns';

const STATUS_COLORS = {
  pitched: '#3b82f6',
  negotiating: '#f59e0b',
  live: '#D4AF37',
  paid: '#22c55e',
};

export default function EarningsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  const totalEarned = deals.filter(d => d.status === 'paid').reduce((acc, d) => acc + d.amount, 0);
  const pendingPayout = deals.filter(d => ['live', 'negotiating'].includes(d.status)).reduce((acc, d) => acc + d.amount, 0);
  const thisMonthDeals = deals.filter(d => isSameMonth(new Date(d.created_at), new Date())).reduce((acc, d) => acc + d.amount, 0);
  
  const brandValueMap: Record<string, number> = {};
  deals.forEach(d => {
    brandValueMap[d.brand_name] = (brandValueMap[d.brand_name] || 0) + d.amount;
  });
  const bestBrand = Object.entries(brandValueMap).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  const metrics = [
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
    const value = deals
      .filter(deal => deal.status === 'paid' && isSameMonth(new Date(deal.deadline), d))
      .reduce((acc, deal) => acc + deal.amount, 0);
    return { name: monthName, value };
  });

  const dealBreakdown = Object.entries(STATUS_COLORS).map(([status, color]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: deals.filter(d => d.status === status).length,
    color
  })).filter(d => d.value > 0);

  const brandSummary = Object.entries(brandValueMap).map(([brand, total]) => {
    const brandDeals = deals.filter(d => d.brand_name === brand);
    return {
      name: brand,
      count: brandDeals.length,
      value: total,
    };
  }).sort((a, b) => b.value - a.value);

  if (isLoading) return (
    <div className="animate-pulse space-y-12 pb-24 px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-muted/20 rounded-[2.5rem] border border-border/50" />)}
      </div>
      <div className="h-96 bg-muted/10 rounded-[2.5rem] border border-border/30" />
    </div>
  );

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

  return (
    <div className="space-y-12 pb-24 px-4 overflow-x-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <div className="flex items-center gap-2 text-primary mb-3">
             <div className="w-12 h-[2px] bg-primary" />
             <span className="text-[11px] font-black uppercase tracking-[0.4em]">Revenue Intelligence</span>
           </div>
          <h1 className="text-5xl font-serif font-black text-foreground tracking-tight leading-tight">Financial<br />Performance</h1>
        </div>
        <button 
          onClick={handleExport}
          className="group flex items-center gap-3 px-8 py-4 bg-card border border-border rounded-2xl hover:bg-muted transition-all text-[11px] font-black uppercase tracking-widest shadow-xl active:scale-95"
        >
          <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
          <Download className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
          Fiscal Export
        </button>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((m, i) => (
          <div key={i} className="relative p-8 bg-card border border-border rounded-[2.5rem] group hover:scale-[1.03] hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
               <m.icon className="h-20 w-20" />
             </div>
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-4 group-hover:text-primary transition-colors">{m.label}</p>
            <div className={cn("text-4xl font-serif font-black tracking-tight truncate", m.color)}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* MONTHLY CHART */}
        <div className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 mb-10">Revenue Trajectory (6m)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground) / 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--muted) / 0.5)' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '24px', border: '1px solid hsl(var(--border))', fontSize: '11px', fontWeight: '900', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl flex flex-col items-center">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 mb-10 self-start">Portfolio Composition</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dealBreakdown}
                  innerRadius={75}
                  outerRadius={105}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {dealBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '15px', border: '1px solid hsl(var(--border))', fontSize: '10px', fontWeight: 'black', textTransform: 'uppercase' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-8 mt-6 flex-wrap justify-center px-4">
            {dealBreakdown.map(item => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full shadow-lg" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BRAND TABLE */}
      <div className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl overflow-hidden">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 mb-10">High-Yield Strategic Partnerships</h3>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border/30">
                <th className="pb-8 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/40">Partner Entity</th>
                <th className="pb-8 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/40">Activation Volume</th>
                <th className="pb-8 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 text-right">LTV Valuation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/10">
              {brandSummary.slice(0, 5).map(brand => (
                <tr key={brand.name} className="group hover:bg-muted/30 transition-all duration-500">
                  <td className="py-8">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center font-black text-primary shadow-inner">
                          {brand.name.charAt(0)}
                        </div>
                        <span className="font-serif font-black text-2xl text-foreground group-hover:text-primary transition-colors tracking-tight">{brand.name}</span>
                     </div>
                  </td>
                  <td className="py-8">
                     <span className="px-4 py-2 bg-muted/60 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 border border-border/20 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all">
                       {brand.count} Global Campaigns
                     </span>
                  </td>
                  <td className="py-8 text-right font-serif font-black text-4xl text-primary/90">₹{(brand.value / 1000).toFixed(1)}k</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
