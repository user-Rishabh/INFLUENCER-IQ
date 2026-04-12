'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  IndianRupee, 
  ChevronDown, 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  Zap,
  Star
} from 'lucide-react';
import { getDeals, computeHealthScore } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import AddDealModal from '@/components/dashboard/AddDealModal';

const COLUMNS = [
  { id: 'pitched', label: 'Pitched', color: 'bg-blue-500' },
  { id: 'negotiating', label: 'Negotiating', color: 'bg-amber-500' },
  { id: 'live', label: 'Live', color: 'bg-purple-500' },
  { id: 'paid', label: 'Paid', color: 'bg-green-500' },
];

export default function BoardPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddDealOpen, setIsAddDealOpen] = useState(false);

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

  const stats = [
    { label: 'Active Deals', value: deals.filter(d => d.status !== 'paid').length, color: 'text-[#6366f1]' },
    { label: 'Total Pipeline', value: `₹${(deals.reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-primary' },
    { label: 'Pending Payout', value: `₹${(deals.filter(d => d.status === 'live').reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-amber-500' },
    { label: 'Overdue', value: deals.filter(d => new Date(d.deadline) < new Date() && d.status !== 'paid').length, color: 'text-red-500' },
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
      {/* STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
            className="p-8 bg-card/60 backdrop-blur-2xl border border-white/20 dark:border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.05)] rounded-[2.5rem] group hover:scale-[1.02] transition-all duration-500"
          >
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-3 group-hover:text-primary transition-colors">{stat.label}</p>
            <div className={cn("text-4xl font-serif font-black tracking-tight", stat.color)}>
              {stat.label === 'Overdue' && stat.value === 0 ? (
                <span className="text-green-500/80 text-xl flex items-center gap-2">Clean Slate <CheckCircle2 className="h-6 w-6" /></span>
              ) : stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* KANBAN BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
        {COLUMNS.map((col, colIndex) => {
          const colDeals = deals.filter(d => d.status === col.id);
          return (
            <div key={col.id} className="space-y-6">
              <div className="flex items-center justify-between px-4">
                <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">{col.label}</h3>
                <span className="bg-[#6366f1]/10 text-[#6366f1] px-3 py-1 rounded-full text-[10px] font-black shadow-sm">
                  {colDeals.length}
                </span>
              </div>

              <div className="space-y-6">
                {colDeals.map((deal, dealIndex) => {
                  const health = computeHealthScore(deal);
                  const isOverdue = new Date(deal.deadline) < new Date() && deal.status !== 'paid';
                  
                  return (
                    <motion.div
                      key={deal.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (colIndex * 0.1) + (dealIndex * 0.05), type: "spring", damping: 20 }}
                      className={cn(
                        "group relative p-7 bg-card/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] hover:border-[#6366f1]/40 transition-all cursor-pointer shadow-[0_4px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_24px_56px_-12px_rgba(99,102,241,0.2)]",
                        isOverdue && "border-l-4 border-l-red-500/60"
                      )}
                    >
                      {/* Health Score Ring */}
                      <div className="absolute top-7 right-7 w-12 h-12 transition-transform group-hover:scale-110">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="24" cy="24" r="20"
                            stroke="currentColor"
                            strokeWidth="3.5"
                            fill="transparent"
                            className="text-muted/30"
                          />
                          <motion.circle
                            cx="24" cy="24" r="20"
                            stroke="currentColor"
                            strokeWidth="3.5"
                            fill="transparent"
                            strokeDasharray={125}
                            initial={{ strokeDashoffset: 125 }}
                            animate={{ strokeDashoffset: 125 - (125 * health) / 100 }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className={cn(
                              health >= 80 ? "text-green-500/80 shadow-[0_0_15px_rgba(34,197,94,0.4)]" : health >= 50 ? "text-[#6366f1]/80" : "text-red-500/80"
                            )}
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-black text-foreground/80">
                          {health}
                        </span>
                      </div>

                      <h4 className="font-serif font-black text-2xl mb-2.5 pr-14 text-foreground group-hover:text-[#6366f1] transition-colors leading-tight tracking-tight">{deal.brand_name}</h4>
                      <p className="text-[11px] font-black text-muted-foreground/50 mb-8 line-clamp-1 uppercase tracking-widest">{deal.deliverable}</p>

                      <div className="h-px w-full bg-gradient-to-r from-border/40 via-border/10 to-transparent mb-6" />

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex flex-col">
                           <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.2em] mb-1">Valuation</span>
                           <span className="font-serif font-black text-2xl text-primary/90">₹{(deal.amount / 1000).toFixed(0)}k</span>
                        </div>
                        
                        <div className={cn(
                          "flex flex-col items-end gap-1.5",
                          isOverdue ? "text-red-400" : "text-muted-foreground/40"
                        )}>
                           <span className="text-[9px] font-black uppercase tracking-[0.2em]">Deadline</span>
                           <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#6366f1]/5 border border-[#6366f1]/10 text-[10px] font-black tracking-[0.1em]">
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
                   className="w-full py-6 flex items-center justify-center gap-4 bg-[#6366f1]/5 border-2 border-dashed border-[#6366f1]/20 rounded-[2.5rem] text-[#6366f1]/40 hover:text-[#6366f1] hover:border-[#6366f1]/40 hover:bg-[#6366f1]/10 transition-all duration-500 text-[11px] font-black uppercase tracking-[0.3em] group relative overflow-hidden shadow-sm"
                >
                  <Plus className="h-4 w-4 transform group-hover:rotate-90 transition-transform duration-500 z-10" />
                  <span className="z-10">Initiate Deal</span>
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
    </>
  );
}
