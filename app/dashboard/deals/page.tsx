'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle,
  ChevronRight,
  Inbox,
  Filter,
  BarChart2
} from 'lucide-react';
import { getDeals, getChannels, computeHealthScore } from '@/lib/supabase/actions';
import { Deal, Channel } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useChannel } from '@/lib/context/ChannelContext';
import DealDetailModal from '@/components/dashboard/DealDetailModal';

export default function DealsPage() {
  const { selectedChannel } = useChannel();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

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
    const channelMatch = !selectedChannel || d.channel_id === selectedChannel.id;
    if (!channelMatch) return false;

    if (filter === 'all') return true;
    if (filter === 'overdue') return new Date(d.deadline) < new Date() && d.status !== 'paid';
    return d.status === filter;
  });

  const filterOptions = [
    { id: 'all', label: 'All Protocols' },
    { id: 'pitched', label: 'Pitched' },
    { id: 'negotiating', label: 'Negotiating' },
    { id: 'live', label: 'In Execution' },
    { id: 'paid', label: 'Settled' },
    { id: 'overdue', label: 'Critical Risk' },
  ];

  if (isLoading) return (
    <div className="animate-pulse space-y-12 pb-24 px-4 font-outfit">
      <div className="h-14 w-1/3 bg-muted/20 rounded-2xl" />
      <div className="h-96 bg-muted/10 rounded-[3rem] border border-border/30" />
    </div>
  );

  return (
    <div className="space-y-12 pb-24 px-4 overflow-x-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <div className="flex items-center gap-2 text-primary mb-3">
             <BarChart2 className="h-4 w-4" />
             <span className="text-[11px] font-black uppercase tracking-[0.4em]">Asset Registry</span>
           </div>
          <h1 className="text-5xl font-serif font-black text-foreground tracking-tight leading-tight">Master<br />Pipeline</h1>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {filterOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={cn(
                "px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm border",
                filter === opt.id 
                  ? "bg-primary text-primary-foreground border-primary shadow-xl shadow-primary/20" 
                  : "bg-card/40 text-muted-foreground/60 hover:text-foreground border-border/60 hover:border-primary/40 backdrop-blur-xl"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] overflow-hidden shadow-2xl relative">
        <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none">
          <Filter className="h-48 w-48" />
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          {filteredDeals.length > 0 ? (
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="border-b border-border/40 bg-muted/20">
                  <th className="px-8 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 text-center">Protocol Integrity</th>
                  <th className="px-8 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Entity / Strategy</th>
                  <th className="px-8 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Valuation</th>
                  <th className="px-8 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Deadline</th>
                  <th className="px-8 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Market Node</th>
                  <th className="px-8 py-8 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Execution Tier</th>
                  <th className="px-8 py-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/20">
                {filteredDeals.map((deal) => {
                  const channel = channels.find(c => c.id === deal.channel_id);
                  const health = computeHealthScore(deal);
                  const isOverdue = new Date(deal.deadline) < new Date() && deal.status !== 'paid';

                  return (
                    <motion.tr 
                      key={deal.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => setSelectedDeal(deal)}
                      className="group hover:bg-muted/30 transition-all duration-500 cursor-pointer"
                    >
                      <td className="px-8 py-8">
                         <div className="flex justify-center">
                           <div className="relative w-12 h-12">
                              <svg className="w-full h-full transform -rotate-90">
                                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2.5" fill="transparent" className="text-muted/10" />
                                <circle
                                  cx="24" cy="24" r="20"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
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
                         </div>
                      </td>
                      <td className="px-8 py-8">
                        <p className="font-serif font-black text-2xl text-foreground group-hover:text-primary transition-all tracking-tight leading-tight">{deal.brand_name}</p>
                        <p className="text-[10px] text-muted-foreground/40 font-black uppercase tracking-[0.2em] mt-1.5">{deal.deliverable}</p>
                      </td>
                      <td className="px-8 py-8 font-serif font-black text-3xl text-foreground/80 tracking-tight">₹{(deal.amount / 1000).toFixed(0)}k</td>
                      <td className="px-8 py-8">
                        <div className={cn(
                          "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] w-fit flex items-center gap-2",
                          isOverdue ? "bg-red-500/10 text-red-500 border border-red-500/20" : "bg-primary/5 text-primary border border-primary/20"
                        )}>
                          {isOverdue && <AlertTriangle className="h-3 w-3" />}
                          {new Date(deal.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-8 py-8">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black shadow-lg text-[10px] text-primary" style={{ backgroundColor: `${channel?.color}15`, border: `1px solid ${channel?.color}30` }}>
                            {channel?.name?.charAt(0)}
                          </div>
                          <span className="text-xs text-foreground/80 font-black uppercase tracking-widest">{channel?.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-8">
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-[0.3em] px-3.5 py-1.5 rounded-full shadow-inner",
                          deal.status === 'paid' ? "bg-green-500/10 text-green-500" :
                          deal.status === 'live' ? "bg-purple-500/10 text-purple-500" :
                          deal.status === 'negotiating' ? "bg-amber-500/10 text-amber-500" :
                          "bg-blue-500/10 text-blue-500"
                        )}>
                          {deal.status}
                        </span>
                      </td>
                      <td className="px-8 py-8 text-right">
                         <div className="text-muted-foreground/20 hover:text-primary transition-all p-3 hover:bg-primary/5 rounded-2xl group/btn inline-block">
                           <ChevronRight className="h-6 w-6 group-hover/btn:translate-x-1 transition-transform" />
                         </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center py-40 text-center">
              <div className="w-32 h-32 bg-muted/20 rounded-[2.5rem] flex items-center justify-center mb-10 border border-border/40 shadow-inner group transition-all">
                <Inbox className="h-12 w-12 text-muted-foreground/20 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-3xl font-serif font-black text-foreground mb-3 tracking-tight">Node Desynchronized</h3>
              <p className="text-muted-foreground/40 text-[10px] font-black uppercase tracking-[0.3em] max-w-sm px-4 leading-relaxed">
                No intelligence records found for this market node. Verify filters or initialize a new protocol entry.
              </p>
            </div>
          )}
        </div>
      </div>
      <DealDetailModal 
        deal={selectedDeal}
        isOpen={!!selectedDeal}
        onClose={() => setSelectedDeal(null)}
      />
    </div>
  );
}
