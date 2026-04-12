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
              "px-4 py-2 rounded-full text-xs font-bold transition-all",
              filter === opt.id 
                ? "bg-gold text-luxury-black shadow-lg shadow-gold/20" 
                : "bg-white/5 text-white/40 hover:bg-white/10"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">
        {filteredDeals.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white/20 text-center">Health</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white/20">Brand / Deliverable</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white/20">Amount</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white/20">Deadline</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white/20">Channel</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white/20">Status</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal) => {
                const channel = channels.find(c => c.id === deal.channel_id);
                const health = computeHealthScore(deal);
                const isOverdue = new Date(deal.deadline) < new Date() && deal.status !== 'paid';

                return (
                  <motion.tr 
                    key={deal.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-5">
                       <div className="flex justify-center">
                         <div className={cn(
                           "w-10 h-6 rounded-full flex items-center justify-center text-[10px] font-black",
                           health >= 80 ? "bg-green-500/10 text-green-500" : 
                           health >= 50 ? "bg-amber-500/10 text-amber-500" : 
                           "bg-red-500/10 text-red-500"
                         )}>
                           {health}
                         </div>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-serif font-bold text-white group-hover:text-gold transition-colors">{deal.brand_name}</p>
                      <p className="text-[10px] text-white/30 truncate max-w-[200px]">{deal.deliverable}</p>
                    </td>
                    <td className="px-6 py-5 font-serif font-bold text-white/80">₹{(deal.amount / 1000).toFixed(1)}k</td>
                    <td className="px-6 py-5">
                      <div className={cn(
                        "text-xs font-medium flex items-center gap-1.5",
                        isOverdue ? "text-red-400" : "text-white/60"
                      )}>
                        {isOverdue && <AlertTriangle className="h-3.5 w-3.5" />}
                        {new Date(deal.deadline).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: channel?.color }}>
                          {channel?.name?.charAt(0)}
                        </div>
                        <span className="text-xs text-white/40">{channel?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md",
                        deal.status === 'paid' ? "bg-green-500/10 text-green-500" :
                        deal.status === 'live' ? "bg-purple-500/10 text-purple-500" :
                        deal.status === 'negotiating' ? "bg-amber-500/10 text-amber-500" :
                        "bg-blue-500/10 text-blue-500"
                      )}>
                        {deal.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                       <button className="text-white/20 hover:text-white transition-colors">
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
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <Inbox className="h-10 w-10 text-white/10" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">No deals found</h3>
            <p className="text-white/40 text-sm max-w-sm">
              We couldn&apos;t find any deals matching your current filter. Try selecting a different category or add a new deal.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
