'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { getDeals, computeHealthScore } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import AddDealModal from '@/components/dashboard/AddDealModal';
import DealDetailModal from '@/components/dashboard/DealDetailModal';
import { useChannel } from '@/lib/context/ChannelContext';

const COLUMNS = [
  {
    id: 'pitched',
    label: 'Pitched',
    accent: '#6366f1',
    bg: 'bg-indigo-50',
    badge: 'bg-indigo-100 text-indigo-700',
  },
  {
    id: 'negotiating',
    label: 'Negotiating',
    accent: '#F5C842',
    bg: 'bg-yellow-50',
    badge: 'bg-yellow-100 text-yellow-700',
  },
  {
    id: 'live',
    label: 'Live',
    accent: '#22c55e',
    bg: 'bg-green-50',
    badge: 'bg-green-100 text-green-700',
    isLive: true,
  },
  {
    id: 'paid',
    label: 'Paid',
    accent: '#94a3b8',
    bg: 'bg-slate-50',
    badge: 'bg-slate-100 text-slate-600',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

function HealthRing({ score }: { score: number }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * score) / 100;
  const color = score >= 80 ? '#22c55e' : score >= 50 ? '#F5C842' : '#E85D5D';

  return (
    <div className="relative w-10 h-10">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r={r} stroke="#E8DDD0" strokeWidth="3" fill="none" />
        <motion.circle
          cx="20" cy="20" r={r}
          stroke={color}
          strokeWidth="3"
          fill="none"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-[#1A1A2E]">
        {score}
      </span>
    </div>
  );
}

export default function BoardPage() {
  const { selectedChannel } = useChannel();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddDealOpen, setIsAddDealOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  async function fetchDeals() {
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
    fetchDeals();
  }, []);

  const filteredDeals = selectedChannel
    ? deals.filter(d => d.channel_id === selectedChannel.id)
    : deals;

  const stats = [
    {
      label: 'Active Deals',
      value: filteredDeals.filter(d => d.status !== 'paid').length,
      color: '#6366f1',
      bg: 'bg-indigo-50',
    },
    {
      label: 'Total Pipeline',
      value: `₹${(filteredDeals.reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`,
      color: '#C49A0A',
      bg: 'bg-yellow-50',
    },
    {
      label: 'Pending Payout',
      value: `₹${(filteredDeals.filter(d => d.status === 'live').reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`,
      color: '#F5C842',
      bg: 'bg-amber-50',
    },
    {
      label: 'Overdue',
      value: filteredDeals.filter(
        d => new Date(d.deadline) < new Date() && d.status !== 'paid'
      ).length,
      color: '#E85D5D',
      bg: 'bg-red-50',
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-24 bg-white rounded-2xl border border-[#E8DDD0] animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-64 bg-white rounded-2xl border border-[#E8DDD0] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8 pb-12">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#1A1A2E] mb-1">Deal Board</h1>
            <p className="text-sm text-[#1A1A2E]/50 font-medium">
              {filteredDeals.length} deals
              {selectedChannel && ` · ${selectedChannel.name}`}
            </p>
          </div>
          {selectedChannel && (
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-[#F5C842]/40 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#F5C842] animate-pulse" />
              <span className="text-xs font-semibold text-[#C49A0A]">
                Filtering: {selectedChannel.name}
              </span>
            </div>
          )}
        </div>

        {/* STAT CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className={cn(
                'p-5 rounded-2xl border border-[#E8DDD0] bg-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 cursor-default',
                stat.bg
              )}
            >
              <p className="text-xs font-semibold text-[#1A1A2E]/50 uppercase tracking-wider mb-2">
                {stat.label}
              </p>
              <div
                className="text-3xl font-black tracking-tight"
                style={{ color: stat.color }}
              >
                {stat.label === 'Overdue' && stat.value === 0 ? (
                  <span className="text-green-500 text-lg flex items-center gap-1.5">
                    <CheckCircle2 className="h-5 w-5" />
                    All clear
                  </span>
                ) : (
                  stat.value
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* KANBAN COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {COLUMNS.map((col, colIndex) => {
            const colDeals = filteredDeals.filter(d => d.status === col.id);
            return (
              <div key={col.id} className="flex flex-col gap-3">
                {/* Column Header */}
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    {col.isLive && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                      </span>
                    )}
                    <span
                      className="text-xs font-black uppercase tracking-widest"
                      style={{ color: col.accent }}
                    >
                      {col.label}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'text-xs font-bold px-2.5 py-0.5 rounded-full',
                      col.badge
                    )}
                  >
                    {colDeals.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex flex-col gap-3 min-h-[60px]">
                  <AnimatePresence>
                    {colDeals.map((deal, dealIndex) => {
                      const health = computeHealthScore(deal);
                      const isOverdue =
                        new Date(deal.deadline) < new Date() && deal.status !== 'paid';

                      return (
                        <motion.div
                          key={deal.id}
                          custom={colIndex * 4 + dealIndex}
                          variants={cardVariants}
                          initial="hidden"
                          animate="visible"
                          exit={{ opacity: 0, scale: 0.95 }}
                          onClick={() => setSelectedDeal(deal)}
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className={cn(
                            'group relative bg-white rounded-2xl p-5 border cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-200',
                            isOverdue
                              ? 'border-l-4 border-l-[#E85D5D] border-[#E8DDD0]'
                              : 'border-[#E8DDD0] hover:border-[#F5C842]/50'
                          )}
                        >
                          {/* Health ring top-right */}
                          <div className="absolute top-4 right-4">
                            <HealthRing score={health} />
                          </div>

                          <h4 className="font-black text-[#1A1A2E] text-base mb-1 pr-12 leading-tight group-hover:text-[#C49A0A] transition-colors">
                            {deal.brand_name}
                          </h4>
                          <p className="text-xs text-[#1A1A2E]/40 font-medium mb-4 line-clamp-1 uppercase tracking-wide">
                            {deal.deliverable}
                          </p>

                          <div className="flex items-end justify-between">
                            <div>
                              <p className="text-[10px] text-[#1A1A2E]/30 font-semibold uppercase tracking-wide mb-0.5">
                                Value
                              </p>
                              <span className="text-xl font-black text-[#1A1A2E]">
                                ₹{(deal.amount / 1000).toFixed(0)}k
                              </span>
                            </div>
                            <div
                              className={cn(
                                'flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold',
                                isOverdue
                                  ? 'bg-red-50 text-[#E85D5D] border border-red-100'
                                  : 'bg-[#F5F0EB] text-[#1A1A2E]/60 border border-[#E8DDD0]'
                              )}
                            >
                              {isOverdue && <AlertTriangle className="h-3 w-3" />}
                              {new Date(deal.deadline).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                              })}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Add deal button */}
                  <button
                    onClick={() => setIsAddDealOpen(true)}
                    className="w-full py-4 flex items-center justify-center gap-2 border-2 border-dashed border-[#E8DDD0] rounded-2xl text-[#1A1A2E]/30 hover:text-[#C49A0A] hover:border-[#F5C842]/50 hover:bg-[#F5C842]/5 transition-all duration-200 text-xs font-bold uppercase tracking-wider group"
                  >
                    <Plus
                      className="h-3.5 w-3.5 group-hover:rotate-90 transition-transform duration-300"
                    />
                    Add Deal
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AddDealModal
        isOpen={isAddDealOpen}
        onClose={() => setIsAddDealOpen(false)}
        onSuccess={() => {
          setIsAddDealOpen(false);
          fetchDeals();
        }}
      />

      <DealDetailModal
        deal={selectedDeal}
        isOpen={!!selectedDeal}
        onClose={() => setSelectedDeal(null)}
      />
    </>
  );
}
