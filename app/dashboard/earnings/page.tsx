'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Download, TrendingUp, CreditCard, Target, BarChart3, PieChart as PieIcon,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid,
} from 'recharts';
import { motion, useInView } from 'framer-motion';
import { getDeals } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, isSameMonth } from 'date-fns';
import { useChannel } from '@/lib/context/ChannelContext';

const STATUS_COLORS = {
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
};

export default function EarningsPage() {
  const { selectedChannel } = useChannel();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  const brandValueMap: Record<string, number> = {};
  filteredDeals.forEach(d => {
    brandValueMap[d.brand_name] = (brandValueMap[d.brand_name] || 0) + d.amount;
  });
  const bestBrand = Object.entries(brandValueMap).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  const metrics = [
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
    </div>
  );
}
