'use client';

import { useState, useEffect } from 'react';
<<<<<<< HEAD
import { motion } from 'framer-motion';
import { 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Layout
} from 'lucide-react';
=======
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
>>>>>>> master
import { getDeals, computeHealthScore } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import AddDealModal from '@/components/dashboard/AddDealModal';
import DealDetailModal from '@/components/dashboard/DealDetailModal';
import { useChannel } from '@/lib/context/ChannelContext';

const COLUMNS = [
<<<<<<< HEAD
  { id: 'pitched', label: 'Pitched', color: 'bg-blue-500' },
  { id: 'negotiating', label: 'Negotiating', color: 'bg-amber-500' },
  { id: 'live', label: 'Live', color: 'bg-purple-500' },
  { id: 'paid', label: 'Paid', color: 'bg-green-500' },
];

=======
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

>>>>>>> master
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

<<<<<<< HEAD
  // Filter deals based on selected channel
  const filteredDeals = selectedChannel 
    ? deals.filter(d => d.channel_id === selectedChannel.id) 
    : deals;

  const stats = [
    { label: 'Active Deals', value: filteredDeals.filter(d => d.status !== 'paid').length, color: 'text-[#6366f1]' },
    { label: 'Total Pipeline', value: `₹${(filteredDeals.reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-primary' },
    { label: 'Pending Payout', value: `₹${(filteredDeals.filter(d => d.status === 'live').reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-amber-500' },
    { label: 'Overdue', value: filteredDeals.filter(d => new Date(d.deadline) < new Date() && d.status !== 'paid').length, color: 'text-red-500' },
=======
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
>>>>>>> master
  ];

  if (isLoading) {
    return (
<<<<<<< HEAD
      <div className="animate-pulse space-y-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-muted/20 rounded-[2rem] border border-border/50" />)}
=======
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
>>>>>>> master
        </div>
      </div>
    );
  }

  return (
    <>
<<<<<<< HEAD
    <div className="space-y-12 pb-24 px-4 overflow-x-hidden">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <div className="flex items-center gap-2 text-primary mb-3">
             <Layout className="h-4 w-4" />
             <span className="text-[11px] font-black uppercase tracking-[0.4em]">Operations Protocol</span>
           </div>
          <h1 className="text-5xl font-serif font-black text-foreground tracking-tight leading-tight">Project<br />Orchestration</h1>
        </div>
        <div className="flex gap-4">
           {selectedChannel && (
               <div className="px-6 py-3 rounded-2xl bg-primary/5 border border-primary/20 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary/80">Filtering by {selectedChannel.name}</span>
               </div>
           )}
        </div>
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-card/60 backdrop-blur-3xl border border-white/20 dark:border-white/5 shadow-2xl rounded-[2.5rem] group hover:border-primary/20 transition-all duration-500"
          >
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-3 group-hover:text-primary transition-colors">{stat.label}</p>
            <div className={cn("text-4xl font-serif font-black tracking-tight", stat.color)}>
              {stat.label === 'Overdue' && stat.value === 0 ? (
                <span className="text-green-500/80 text-xl flex items-center gap-2 font-serif uppercase tracking-widest">Minimal Risk <CheckCircle2 className="h-4 w-4" /></span>
              ) : stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* KANBAN BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
        {COLUMNS.map((col, colIndex) => {
          const colDeals = filteredDeals.filter(d => d.status === col.id);
          return (
            <div key={col.id} className="space-y-6">
              <div className="flex items-center justify-between px-4">
                <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">{col.label}</h3>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black shadow-inner">
                  {colDeals.length}
                </span>
              </div>

              <div className="space-y-6 min-h-[50px]">
                {colDeals.map((deal, dealIndex) => {
                  const health = computeHealthScore(deal);
                  const isOverdue = new Date(deal.deadline) < new Date() && deal.status !== 'paid';
                  
                  return (
                    <motion.div
                      key={deal.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (colIndex * 0.05) + (dealIndex * 0.02) }}
                      onClick={() => setSelectedDeal(deal)}
                      className={cn(
                        "group relative p-7 bg-card/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] hover:border-primary/40 transition-all cursor-pointer shadow-xl hover:shadow-primary/5",
                        isOverdue && "border-l-4 border-l-red-500/60"
                      )}
                    >
                      <div className="absolute top-7 right-7 w-12 h-12">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-muted/10" />
                          <circle
                            cx="24" cy="24" r="20"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="transparent"
                            strokeDasharray={125}
                            strokeDashoffset={125 - (125 * health) / 100}
                            className={cn(
                              health >= 80 ? "text-green-500/80" : health >= 50 ? "text-primary/80" : "text-red-500/80"
                            )}
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-foreground/80">{health}</span>
                      </div>

                      <h4 className="font-serif font-black text-2xl mb-2.5 pr-14 text-foreground group-hover:text-primary transition-colors leading-tight tracking-tight">{deal.brand_name}</h4>
                      <p className="text-[10px] font-black text-muted-foreground/50 mb-8 line-clamp-1 uppercase tracking-widest">{deal.deliverable}</p>

                      <div className="flex items-center justify-between pt-2 text-wrap overflow-hidden">
                        <div className="flex flex-col">
                           <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.2em] mb-1">Contract Value</span>
                           <span className="font-serif font-black text-2xl text-foreground/90">₹{(deal.amount / 1000).toFixed(0)}k</span>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 min-w-0">
                           <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.2em]">Deadline</span>
                           <div className={cn(
                             "flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all",
                             isOverdue ? "bg-red-500/10 text-red-500 border border-red-500/20" : "bg-primary/5 text-primary border border-primary/20"
                           )}>
                            {isOverdue && <AlertTriangle className="h-3 w-3" />}
                            {new Date(deal.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                           </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                <button 
                   onClick={() => setIsAddDealOpen(true)}
                   className="w-full py-6 flex items-center justify-center gap-4 bg-muted/20 border-2 border-dashed border-border/40 rounded-[2.5rem] text-muted-foreground/40 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-500 text-[11px] font-black uppercase tracking-[0.3em] group shadow-inner"
                >
                  <Plus className="h-4 w-4 transform group-hover:rotate-90 transition-transform duration-500" />
                  Initiate Prototype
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
=======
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
>>>>>>> master
    </>
  );
}
