'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Calendar, 
  Award, 
  Download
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
  Legend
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

  useEffect(() => {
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
    { label: 'Total Earned', value: `₹${(totalEarned / 100000).toFixed(2)}L`, color: 'text-gold', icon: Award },
    { label: 'Pending Payout', value: `₹${(pendingPayout / 1000).toFixed(1)}k`, color: 'text-amber-500', icon: TrendingUp },
    { label: 'This Month', value: `₹${(thisMonthDeals / 1000).toFixed(1)}k`, color: 'text-green-500', icon: Calendar },
    { label: 'Best Brand', value: bestBrand, color: 'text-purple-500', icon: Award },
  ];

  // Prepare Chart Data
  const last6Months = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const monthName = format(d, 'MMM');
    const amount = deals
      .filter(deal => deal.status === 'paid' && isSameMonth(new Date(deal.deadline), d))
      .reduce((acc, deal) => acc + deal.amount, 0);
    return { name: monthName, amount };
  });

  const pieData = Object.entries(STATUS_COLORS).map(([status, color]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: deals.filter(d => d.status === status).length,
    color
  })).filter(d => d.value > 0);

  // Brand Breakdown
  const brandStats = Object.entries(brandValueMap).map(([brand, total]) => {
    const brandDeals = deals.filter(d => d.brand_name === brand);
    return {
      name: brand,
      deals: brandDeals.length,
      value: total,
      health: brandDeals.reduce((acc) => acc + 85, 0) / brandDeals.length, // Mock health for now
      status: brandDeals[0].status
    };
  }).sort((a, b) => b.value - a.value);

  if (isLoading) return <div className="animate-pulse space-y-8 p-8">
    <div className="grid grid-cols-4 gap-6">
      {[1,2,3,4].map(i => <div key={i} className="h-24 bg-white/5 rounded-3xl" />)}
    </div>
    <div className="grid grid-cols-2 gap-6 h-64">
      <div className="bg-white/5 rounded-3xl" />
      <div className="bg-white/5 rounded-3xl" />
    </div>
  </div>;

  return (
    <div className="space-y-10 p-2">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif font-black mb-2">Earnings</h1>
          <p className="text-white/40">Track your revenue and financial performance.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-sm font-bold">
          <Download className="h-4 w-4" />
          Export Data
        </button>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <stat.icon className="h-12 w-12" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">{stat.label}</p>
            <div className={cn("text-2xl font-serif font-black truncate", stat.color)}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] h-[400px] flex flex-col">
          <h3 className="text-lg font-serif font-bold mb-6">Monthly Earnings</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last6Months}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#ffffff40' }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0d0f12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="amount" fill="#D4AF37" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] h-[400px] flex flex-col">
          <h3 className="text-lg font-serif font-bold mb-6">Deal Status Breakdown</h3>
          <div className="flex-1 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d0f12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-10">
               <span className="text-2xl font-serif font-black">{deals.length}</span>
               <span className="text-[10px] text-white/20 uppercase font-black tracking-widest">Deals</span>
            </div>
          </div>
        </div>
      </div>

      {/* BRAND TABLE */}
      <div className="space-y-6">
        <h3 className="text-2xl font-serif font-bold">Top Earning Brands</h3>
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/20">Brand Name</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/20">Total Deals</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/20">Total Value</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/20">Health</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-white/20">Status</th>
              </tr>
            </thead>
            <tbody>
              {brandStats.map((brand, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-5 font-serif font-bold text-white">{brand.name}</td>
                  <td className="px-8 py-5 text-white/40">{brand.deals}</td>
                  <td className="px-8 py-5 font-serif font-bold text-gold">₹{(brand.value / 1000).toFixed(1)}k</td>
                  <td className="px-8 py-5">
                    <div className="w-12 h-6 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center text-[10px] font-black">
                      {brand.health.toFixed(0)}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md bg-white/5 text-white/40">
                      {brand.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
