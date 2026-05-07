'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  AlertCircle, Download, Zap, Globe, Activity, Award, Search,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import { getDeals, computeHealthScore } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, addMonths } from 'date-fns';
import { useChannel } from '@/lib/context/ChannelContext';

/* ── Animated health ring ─────────────────────── */
function AnimatedRing({ score }: { score: number }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * score) / 100;
  const color = score >= 80 ? '#22c55e' : score >= 50 ? '#F5C842' : '#E85D5D';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="relative w-36 h-36">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r={r} stroke="#F5F0EB" strokeWidth="10" fill="none" />
        <motion.circle
          cx="64" cy="64" r={r}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={inView ? { strokeDashoffset: offset } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-3xl font-black"
          style={{ color }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          {score}
        </motion.span>
        <span className="text-[10px] font-bold text-[#1A1A2E]/40 uppercase tracking-wider">/ 100</span>
      </div>
    </div>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
  }),
};

export default function ReportsPage() {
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

  const months = [0, 1, 2].map(i => addMonths(new Date(), i));
  const forecastData = months.map(m => {
    const mn = format(m, 'MMM yy');
    const confirmed = filteredDeals
      .filter(d => d.status === 'paid' && format(new Date(d.deadline), 'MMM yy') === mn)
      .reduce((a, d) => a + d.amount, 0);
    const likely = filteredDeals
      .filter(d => d.status === 'live' && format(new Date(d.deadline), 'MMM yy') === mn)
      .reduce((a, d) => a + d.amount, 0);
    const potential = filteredDeals
      .filter(d => ['negotiating', 'pitched'].includes(d.status) && format(new Date(d.deadline), 'MMM yy') === mn)
      .reduce((a, d) => a + d.amount, 0);
    return { name: mn, confirmed, likely, potential };
  });

  const avgHealth = filteredDeals.length
    ? Math.round(filteredDeals.reduce((a, d) => a + computeHealthScore(d), 0) / filteredDeals.length)
    : 0;

  const criticalDeals = filteredDeals.filter(d => computeHealthScore(d) < 50);

  const totalConfirmed = forecastData.reduce((a, d) => a + d.confirmed, 0);
  const totalLikely = forecastData.reduce((a, d) => a + d.likely, 0);
  const totalPotential = forecastData.reduce((a, d) => a + d.potential, 0);

  const handleExport = () => {
    const headers = ['Brand', 'Deliverable', 'Amount', 'Deadline', 'Status'];
    const rows = filteredDeals.map(d => [
      d.brand_name, d.deliverable, d.amount,
      format(new Date(d.deadline), 'yyyy-MM-dd'), d.status,
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `InfluencerIQ_Reports_${format(new Date(), 'yyyyMMdd')}.csv`;
    a.click();
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-white rounded-xl border border-[#E8DDD0]" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="h-64 bg-white rounded-2xl border border-[#E8DDD0]" />
          <div className="lg:col-span-2 h-64 bg-white rounded-2xl border border-[#E8DDD0]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#1A1A2E] mb-1">Reports</h1>
          <p className="text-sm text-[#1A1A2E]/50 font-medium">
            Decision intelligence{selectedChannel && ` · ${selectedChannel.name}`}
          </p>
        </div>
        <button
          onClick={handleExport}
          className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A2E] text-white text-sm font-bold rounded-xl shadow-md hover:scale-[1.03] active:scale-95 transition-all duration-150"
        >
          <div className="absolute inset-0 bg-[#F5C842]/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>

      {/* TOP ROW: Health Score + Summary stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Health Score ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-[#E8DDD0] shadow-sm p-6 flex flex-col items-center justify-center gap-3"
        >
          <p className="text-xs font-bold text-[#1A1A2E]/40 uppercase tracking-widest">Avg Deal Health</p>
          <AnimatedRing score={avgHealth} />
          <p className="text-xs font-semibold text-[#1A1A2E]/40 text-center">
            {avgHealth >= 80 ? '🟢 Healthy portfolio' : avgHealth >= 50 ? '🟡 Needs attention' : '🔴 Critical — act now'}
          </p>
        </motion.div>

        {/* Forecast summary stats */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Confirmed', value: totalConfirmed, icon: Award, color: '#22c55e', bg: 'bg-green-50', border: 'border-green-200' },
            { label: 'Likely (Live)', value: totalLikely, icon: Activity, color: '#F5C842', bg: 'bg-yellow-50', border: 'border-yellow-200' },
            { label: 'Potential', value: totalPotential, icon: Globe, color: '#6366f1', bg: 'bg-indigo-50', border: 'border-indigo-200' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className={cn(
                'bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200',
                s.border
              )}
            >
              <div className={cn('inline-flex p-2 rounded-xl mb-3', s.bg)}>
                <s.icon className="h-4 w-4" style={{ color: s.color }} />
              </div>
              <p className="text-xs font-semibold text-[#1A1A2E]/40 uppercase tracking-wider mb-1">{s.label}</p>
              <p className="text-2xl font-black" style={{ color: s.color }}>
                ₹{(s.value / 1000).toFixed(0)}k
              </p>
            </motion.div>
          ))}
          {/* Gross potential card */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="sm:col-span-3 bg-[#1A1A2E] rounded-2xl p-5 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-1">Gross Pipeline Potential</p>
              <p className="text-3xl font-black text-[#F5C842]">
                ₹{((totalConfirmed + totalLikely + totalPotential) / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="p-3 bg-[#F5C842]/15 rounded-xl">
              <Zap className="h-6 w-6 text-[#F5C842]" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* REVENUE FORECAST CHART */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-white rounded-2xl border border-[#E8DDD0] shadow-sm p-6"
      >
        <div className="mb-5">
          <h3 className="font-black text-[#1A1A2E] text-sm">Revenue Forecast</h3>
          <p className="text-xs text-[#1A1A2E]/40 font-medium mt-0.5">Next 3 months · Grouped by confidence</p>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={forecastData} barCategoryGap="30%">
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
                contentStyle={{
                  backgroundColor: '#fff',
                  borderRadius: 12,
                  border: '1px solid #E8DDD0',
                  fontSize: 12,
                  fontWeight: 700,
                  boxShadow: '0 8px 30px rgba(26,26,46,0.1)',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}
              />
              <Bar dataKey="confirmed" name="Confirmed" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={20} isAnimationActive animationDuration={1000} />
              <Bar dataKey="likely" name="Likely" fill="#F5C842" radius={[4, 4, 0, 0]} barSize={20} isAnimationActive animationDuration={1100} />
              <Bar dataKey="potential" name="Potential" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} isAnimationActive animationDuration={1200} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* DEAL HEALTH LIST + CRITICAL DEALS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Health list — 2 cols */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-[#E8DDD0] shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-[#F5F0EB] flex items-center justify-between">
            <div>
              <h3 className="font-black text-[#1A1A2E] text-sm">Collaboration Health</h3>
              <p className="text-xs text-[#1A1A2E]/40 font-medium mt-0.5">Real-time scoring per deal</p>
            </div>
            <Activity className="h-4 w-4 text-[#F5C842] animate-pulse" />
          </div>
          <div className="divide-y divide-[#F5F0EB] max-h-[400px] overflow-y-auto custom-scrollbar">
            {filteredDeals.length > 0 ? (
              filteredDeals.map((deal, i) => {
                const score = computeHealthScore(deal);
                const color = score >= 80 ? '#22c55e' : score >= 50 ? '#F5C842' : '#E85D5D';
                return (
                  <motion.div
                    key={deal.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.04 }}
                    className="flex items-center justify-between px-6 py-4 hover:bg-[#F5F0EB]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      {/* mini ring */}
                      <div className="relative w-10 h-10 shrink-0">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
                          <circle cx="20" cy="20" r="15" stroke="#F5F0EB" strokeWidth="3" fill="none" />
                          <motion.circle
                            cx="20" cy="20" r="15"
                            stroke={color}
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray={94.2}
                            initial={{ strokeDashoffset: 94.2 }}
                            animate={{ strokeDashoffset: 94.2 - (94.2 * score) / 100 }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.04 }}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black" style={{ color }}>
                          {score}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-[#1A1A2E] text-sm group-hover:text-[#C49A0A] transition-colors">
                          {deal.brand_name}
                        </p>
                        <p className="text-[10px] text-[#1A1A2E]/40 font-medium uppercase tracking-wide">
                          {deal.deliverable}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-[#1A1A2E] text-sm">₹{(deal.amount / 1000).toFixed(0)}k</p>
                      <p className="text-[10px] text-[#1A1A2E]/40 font-medium">
                        {format(new Date(deal.deadline), 'MMM d')}
                      </p>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="py-12 text-center">
                <Search className="h-8 w-8 text-[#1A1A2E]/10 mx-auto mb-2" />
                <p className="text-sm text-[#1A1A2E]/30 font-semibold">No deals found</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right col: Critical + Rankings */}
        <div className="space-y-5">
          {/* Critical deals */}
          {criticalDeals.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-red-50 border border-red-200 rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 text-[#E85D5D] mb-4">
                <div className="p-1.5 bg-red-100 rounded-lg">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <span className="text-xs font-black uppercase tracking-wider">Critical Risk</span>
              </div>
              <div className="space-y-2">
                {criticalDeals.map(d => (
                  <div
                    key={d.id}
                    className="bg-white rounded-xl p-3 border border-red-100 hover:border-red-200 transition-all cursor-pointer"
                  >
                    <p className="text-[10px] font-bold text-[#E85D5D]/60 uppercase tracking-wide mb-0.5">
                      Score below 50
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-black text-[#1A1A2E]">{d.brand_name}</span>
                      <span className="text-sm font-black text-[#E85D5D]">₹{(d.amount / 1000).toFixed(0)}k</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Top brands ranking */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="bg-white rounded-2xl border border-[#E8DDD0] shadow-sm p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-4 w-4 text-[#F5C842]" />
              <h3 className="text-sm font-black text-[#1A1A2E]">Top Brands</h3>
            </div>
            <div className="space-y-3">
              {Object.entries(
                filteredDeals.reduce((acc: Record<string, number>, d) => {
                  acc[d.brand_name] = (acc[d.brand_name] || 0) + d.amount;
                  return acc;
                }, {})
              )
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([brand, value], i) => (
                  <div key={brand} className="flex items-center gap-3 group">
                    <span className="text-xl font-black text-[#1A1A2E]/10 group-hover:text-[#F5C842] transition-colors w-5">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#1A1A2E] truncate group-hover:text-[#C49A0A] transition-colors">
                        {brand}
                      </p>
                      {/* bar */}
                      <div className="h-1 bg-[#F5F0EB] rounded-full mt-1.5 overflow-hidden">
                        <motion.div
                          className="h-full bg-[#F5C842] rounded-full"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${(value / Math.max(...Object.values(filteredDeals.reduce((acc: Record<string, number>, d) => {
                              acc[d.brand_name] = (acc[d.brand_name] || 0) + d.amount;
                              return acc;
                            }, {})))) * 100}%`,
                          }}
                          transition={{ duration: 0.8, delay: 0.6 + i * 0.06 }}
                        />
                      </div>
                    </div>
                    <span className="text-xs font-black text-[#C49A0A] shrink-0">
                      ₹{(value / 1000).toFixed(0)}k
                    </span>
                  </div>
                ))}
              {filteredDeals.length === 0 && (
                <p className="text-xs text-[#1A1A2E]/30 font-semibold text-center py-4">
                  No deals to rank
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
