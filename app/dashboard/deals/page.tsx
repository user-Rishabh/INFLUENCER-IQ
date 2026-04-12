'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle,
  ChevronRight,
  Inbox
} from 'lucide-react';
import { getDeals, getChannels, computeHealthScore } from '@/lib/supabase/actions';
import { Deal, Channel } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [dealsData, channelsData] = await Promise.all([
          getDeals(),
          getChannels()
        ]);
        setDeals(dealsData);
        setChannels(channelsData);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredDeals = deals.filter(d => {
    if (filter === 'all') return true;
    if (filter === 'overdue') return new Date(d.deadline) < new Date() && d.status !== 'paid';
    return d.status === filter;
  });

  const filterOptions = [
    { id: 'all', label: 'All' },
    { id: 'pitched', label: 'Pitched' },
    { id: 'negotiating', label: 'Negotiating' },
    { id: 'live', label: 'Live' },
    { id: 'paid', label: 'Paid' },
    { id: 'overdue', label: 'Overdue' },
  ];

  if (isLoading) return <div className="animate-pulse space-y-6">
    <div className="h-10 w-1/3 bg-white/5 rounded-xl" />
    <div className="h-64 bg-white/5 rounded-3xl" />
  </div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-black mb-2">All Deals</h1>
        <p className="text-sm text-white/40">Manage and track your entire pipeline across all channels.</p>
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map(opt => (
          <button
            key={opt.id}
            onClick={() => setFilter(opt.id)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm",
              filter === opt.id 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted-foreground/10 border border-border"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        {filteredDeals.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-sidebar/50">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Health</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Brand / Deliverable</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Amount</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Deadline</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Channel</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDeals.map((deal) => {
                const channel = channels.find(c => c.id === deal.channel_id);
                const health = computeHealthScore(deal);
                const isOverdue = new Date(deal.deadline) < new Date() && deal.status !== 'paid';

                return (
                  <motion.tr 
                    key={deal.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-5">
                       <div className="flex justify-center">
                         <div className={cn(
                           "w-10 h-6 rounded-full flex items-center justify-center text-[10px] font-black shadow-sm",
                           health >= 80 ? "bg-green-500/10 text-green-500" : 
                           health >= 50 ? "bg-amber-500/10 text-amber-500" : 
                           "bg-red-500/10 text-red-500"
                         )}>
                           {health}
                         </div>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-serif font-black text-foreground group-hover:text-primary transition-colors">{deal.brand_name}</p>
                      <p className="text-[10px] text-muted-foreground truncate max-w-[200px] font-medium tracking-wide uppercase">{deal.deliverable}</p>
                    </td>
                    <td className="px-6 py-5 font-serif font-black text-foreground/80">₹{(deal.amount / 1000).toFixed(1)}k</td>
                    <td className="px-6 py-5">
                      <div className={cn(
                        "text-xs font-bold flex items-center gap-1.5",
                        isOverdue ? "text-red-500" : "text-muted-foreground"
                      )}>
                        {isOverdue && <AlertTriangle className="h-3.5 w-3.5" />}
                        {new Date(deal.deadline).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-muted flex items-center justify-center text-[10px] font-bold shadow-sm" style={{ backgroundColor: channel?.color }}>
                          {channel?.name?.charAt(0)}
                        </div>
                        <span className="text-xs text-muted-foreground font-bold">{channel?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md shadow-sm border border-transparent",
                        deal.status === 'paid' ? "bg-green-500/10 text-green-500 border-green-500/20" :
                        deal.status === 'live' ? "bg-purple-500/10 text-purple-500 border-purple-500/20" :
                        deal.status === 'negotiating' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                        "bg-blue-500/10 text-blue-500 border-blue-500/20"
                      )}>
                        {deal.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                       <button 
                         onClick={() => window.location.href = '/dashboard/board'}
                         className="text-muted-foreground hover:text-primary transition-all p-2 hover:bg-primary/5 rounded-full"
                       >
                         <ChevronRight className="h-5 w-5" />
                       </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6 border border-border shadow-inner">
              <Inbox className="h-10 w-10 text-muted-foreground/30" />
            </div>
            <h3 className="text-xl font-serif font-black mb-2">Clean Slate</h3>
            <p className="text-muted-foreground text-sm max-w-sm px-4">
              We couldn&apos;t find any deals matching your current filter. Start by adding a new brand collaboration.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
