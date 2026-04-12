'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  AlertTriangle, 
  CheckCircle2
} from 'lucide-react';
import { getDeals, computeHealthScore } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';

const COLUMNS = [
  { id: 'pitched', label: 'Pitched', color: 'bg-blue-500' },
  { id: 'negotiating', label: 'Negotiating', color: 'bg-amber-500' },
  { id: 'live', label: 'Live', color: 'bg-purple-500' },
  { id: 'paid', label: 'Paid', color: 'bg-green-500' },
];

export default function BoardPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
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
    fetchDeals();
  }, []);

  const stats = [
    { label: 'Active Deals', value: deals.filter(d => d.status !== 'paid').length, color: 'text-purple-500' },
    { label: 'Total Pipeline', value: `₹${(deals.reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-gold' },
    { label: 'Pending Payout', value: `₹${(deals.filter(d => d.status === 'live').reduce((acc, d) => acc + d.amount, 0) / 1000).toFixed(1)}k`, color: 'text-amber-500' },
    { label: 'Overdue', value: deals.filter(d => new Date(d.deadline) < new Date() && d.status !== 'paid').length, color: 'text-red-500' },
  ];

  if (isLoading) {
    return <div className="animate-pulse space-y-8">
      <div className="grid grid-cols-4 gap-6">
        {[1,2,3,4].map(i => <div key={i} className="h-24 bg-white/5 rounded-3xl" />)}
      </div>
      <div className="grid grid-cols-4 gap-6 h-[600px]">
        {[1,2,3,4].map(i => <div key={i} className="bg-white/5 rounded-3xl" />)}
      </div>
    </div>;
  }

  return (
    <div className="space-y-8">
      {/* STATS ROW */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl"
          >
            <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">{stat.label}</p>
            <div className={cn("text-3xl font-serif font-black", stat.color)}>
              {stat.label === 'Overdue' && stat.value === 0 ? (
                <span className="text-green-500 text-lg flex items-center gap-2">All clear <CheckCircle2 className="h-5 w-5" /></span>
              ) : stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* KANBAN BOARD */}
      <div className="grid grid-cols-4 gap-6 items-start">
        {COLUMNS.map((col, colIndex) => {
          const colDeals = deals.filter(d => d.status === col.id);
          return (
            <div key={col.id} className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">{col.label}</h3>
                <span className="bg-white/5 text-white/40 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {colDeals.length}
                </span>
              </div>

              <div className="space-y-4">
                {colDeals.map((deal, dealIndex) => {
                  const health = computeHealthScore(deal);
                  const isOverdue = new Date(deal.deadline) < new Date() && deal.status !== 'paid';
                  
                  return (
                    <motion.div
                      key={deal.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (colIndex * 0.1) + (dealIndex * 0.05) }}
                      className={cn(
                        "group relative p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer",
                        isOverdue && "border-l-2 border-l-red-500"
                      )}
                    >
                      {/* Health Score Ring */}
                      <div className="absolute top-4 right-4 w-8 h-8">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="16" cy="16" r="14"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="transparent"
                            className="text-white/5"
                          />
                          <circle
                            cx="16" cy="16" r="14"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="transparent"
                            strokeDasharray={88}
                            strokeDashoffset={88 - (88 * health) / 100}
                            className={cn(
                              health >= 80 ? "text-green-500" : health >= 50 ? "text-amber-500" : "text-red-500"
                            )}
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black">
                          {health}
                        </span>
                      </div>

                      <h4 className="font-serif font-bold text-lg mb-1 pr-10">{deal.brand_name}</h4>
                      <p className="text-xs text-white/40 mb-4">{deal.deliverable}</p>

                      <div className="flex items-center justify-between mt-6">
                        <span className="font-serif font-bold text-gold">₹{(deal.amount / 1000).toFixed(0)}k</span>
                        
                        <div className={cn(
                          "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md",
                          isOverdue ? "text-red-400 bg-red-400/10" : "text-white/40"
                        )}>
                          {isOverdue && <AlertTriangle className="h-3 w-3" />}
                          {new Date(deal.deadline).toLocaleDateString()}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                <button className="w-full py-3 flex items-center justify-center gap-2 border border-dashed border-white/10 rounded-2xl text-white/20 hover:text-gold hover:border-gold/30 hover:bg-gold/5 transition-all text-sm font-medium group">
                  <Plus className="h-4 w-4 transform group-hover:rotate-90 transition-transform" />
                  Add Deal
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
