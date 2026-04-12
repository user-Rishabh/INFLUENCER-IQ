'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  IndianRupee, 
  ChevronDown, 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  Zap,
  Star,
  Search,
  Layout
} from 'lucide-react';
import { getDeals, computeHealthScore } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import AddDealModal from '@/components/dashboard/AddDealModal';
import DealDetailModal from '@/components/dashboard/DealDetailModal';
import { useChannel } from '@/lib/context/ChannelContext';

const COLUMNS = [
  { id: 'pitched', label: 'Pitched', color: 'bg-blue-500' },
  { id: 'negotiating', label: 'Negotiating', color: 'bg-amber-500' },
  { id: 'live', label: 'Live', color: 'bg-purple-500' },
  { id: 'paid', label: 'Paid', color: 'bg-green-500' },
];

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

  // Filter deals based on selected channel
  const filteredDeals = selectedChannel 
    ? deals.filter(d => d.channel_id === selectedChannel.id) 
    : deals;

  const stats = [
    { label: 'Active Deals', value: filteredDeals.filter(d => d.status !== 'paid').length, color: 'text-[#6366f1]' },
    { label: 'Total Pipeline', value: `₹${(filteredDeals.reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-primary' },
    { label: 'Pending Payout', value: `₹${(filteredDeals.filter(d => d.status === 'live').reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-amber-500' },
    { label: 'Overdue', value: filteredDeals.filter(d => new Date(d.deadline) < new Date() && d.status !== 'paid').length, color: 'text-red-500' },
  ];

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-muted/20 rounded-[2rem] border border-border/50" />)}
        </div>
      </div>
    );
  }

  return (
    <>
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
    </>
  );
}
