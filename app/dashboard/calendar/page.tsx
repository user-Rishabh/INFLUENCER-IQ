'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Info,
  Calendar as CalendarIcon,
  Search
} from 'lucide-react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  differenceInDays 
} from 'date-fns';
import { getDeals } from '@/lib/supabase/actions';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useChannel } from '@/lib/context/ChannelContext';

export default function CalendarPage() {
  const { selectedChannel } = useChannel();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [deals, setDeals] = useState<Deal[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  // Filter deals based on selected channel
  const filteredDeals = selectedChannel 
    ? deals.filter(d => d.channel_id === selectedChannel.id) 
    : deals;

  const renderHeader = () => {
    return (
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-primary/10 rounded-3xl shadow-inner group">
            <CalendarIcon className="h-8 w-8 text-primary group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <h1 className="text-4xl font-serif font-black tracking-tight text-foreground">{format(currentMonth, 'MMMM yyyy')}</h1>
            <p className="text-[10px] text-muted-foreground/60 uppercase font-black tracking-[0.3em] mt-1.5 flex items-center gap-2">
               Delivery Management Protocol 
               {selectedChannel && <span className="text-primary italic animate-pulse">| {selectedChannel.name} Node</span>}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-card/40 backdrop-blur-2xl p-2 rounded-2xl border border-border/40 shadow-xl">
          <button onClick={prevMonth} className="p-3 bg-muted/20 hover:bg-muted/40 rounded-xl transition-all text-muted-foreground/60 hover:text-foreground active:scale-90">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setCurrentMonth(new Date())} 
            className="px-6 py-2.5 bg-primary/10 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary/20 transition-all active:scale-95"
          >
            Present
          </button>
          <button onClick={nextMonth} className="p-3 bg-muted/20 hover:bg-muted/40 rounded-xl transition-all text-muted-foreground/60 hover:text-foreground active:scale-90">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="grid grid-cols-7 mb-6 px-4">
        {days.map(day => (
          <div key={day} className="text-center text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/30">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const dayDeals = filteredDeals.filter(d => isSameDay(new Date(d.deadline), cloneDay));
        const isToday = isSameDay(day, new Date());
        const isSelected = selectedDate && isSameDay(day, selectedDate);
        const isCurrentMonth = isSameMonth(day, monthStart);

        days.push(
          <div
            key={day.toString()}
            className={cn(
              "relative min-h-[160px] border border-border/20 p-4 transition-all cursor-pointer group flex flex-col",
              !isCurrentMonth ? "bg-muted/5 opacity-20" : "bg-card/40 hover:bg-muted/40",
              isToday && "bg-primary/[0.03]",
              isSelected && "ring-2 ring-inset ring-primary/40 z-10 bg-primary/[0.02]"
            )}
            onClick={() => setSelectedDate(cloneDay)}
          >
             {isToday && <div className="absolute top-0 left-0 w-full h-[2px] bg-primary animate-pulse" />}
             
             <div className="flex justify-between items-start mb-4">
               <span className={cn(
                 "text-sm font-black tracking-tight",
                 isToday ? "text-primary scale-110" : isCurrentMonth ? "text-foreground/80" : "text-muted-foreground/30"
               )}>
                 {format(day, 'd')}
               </span>
               {dayDeals.length > 0 && (
                 <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(197,160,89,0.5)]" />
               )}
             </div>

             <div className="space-y-2 flex-grow">
               {dayDeals.slice(0, 3).map(deal => (
                  <motion.div 
                    key={deal.id}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={cn(
                      "px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider truncate border shadow-sm",
                      deal.status === 'paid' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                      deal.status === 'live' ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' :
                      'bg-primary/5 text-primary border-primary/20'
                    )}
                  >
                    {deal.brand_name}
                  </motion.div>
                ))}
                {dayDeals.length > 3 && (
                  <p className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest pl-1">
                    + {dayDeals.length - 3} More
                  </p>
                )}
             </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[3rem] overflow-hidden shadow-2xl relative">
       <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
          <CalendarIcon className="h-64 w-64" />
       </div>
       {rows}
    </div>;
  };

  if (isLoading) return (
    <div className="animate-pulse space-y-12 pb-24 px-4">
      <div className="h-20 w-1/3 bg-muted/20 rounded-3xl" />
      <div className="h-[600px] w-full bg-muted/20 rounded-[3rem]" />
    </div>
  );

  return (
    <div className="space-y-6 pb-24 px-4">
      {renderHeader()}
      {renderDays()}
      {renderCells()}

      <AnimatePresence>
        {selectedDate && (
          <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/40 backdrop-blur-md z-[60]"
            onClick={() => setSelectedDate(null)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className="fixed bottom-12 left-1/2 transform -translate-x-1/2 w-full max-w-2xl bg-card border border-border rounded-[3.5rem] p-12 shadow-2xl z-[70] backdrop-blur-3xl overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                <CalendarIcon className="h-40 w-40" />
             </div>
             
            <div className="flex justify-between items-center mb-12 relative z-10">
              <div>
                <h3 className="text-4xl font-serif font-black text-foreground tracking-tight">{format(selectedDate, 'do MMMM')}</h3>
                <p className="text-[10px] text-muted-foreground/60 uppercase font-black tracking-[0.3em] mt-2">Daily Execution Protocol</p>
              </div>
              <button 
                onClick={() => setSelectedDate(null)}
                className="p-4 bg-muted/20 hover:bg-muted/40 rounded-2xl transition-all text-muted-foreground hover:text-foreground active:scale-90"
              >
                <ChevronRight className="h-6 w-4 rotate-90" />
              </button>
            </div>

            <div className="space-y-6 relative z-10">
               {filteredDeals.filter(d => isSameDay(new Date(d.deadline), selectedDate)).length > 0 ? (
                 filteredDeals.filter(d => isSameDay(new Date(d.deadline), selectedDate)).map(deal => (
                   <div key={deal.id} className="p-8 bg-muted/[0.03] border border-border/50 rounded-[2.5rem] flex items-center justify-between group hover:border-primary/40 transition-all shadow-xl">
                     <div className="flex items-center gap-7">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center font-black text-2xl text-primary shadow-inner">
                          {deal.brand_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-serif font-black text-3xl text-foreground group-hover:text-primary transition-colors tracking-tight leading-tight">{deal.brand_name}</p>
                          <p className="text-[10px] text-muted-foreground/40 uppercase font-black tracking-widest mt-1.5">{deal.deliverable}</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="font-serif font-black text-3xl text-primary tracking-tight">₹{(deal.amount / 1000).toFixed(0)}k</p>
                        <span className={cn(
                          "inline-block px-4 py-1.5 rounded-xl text-[10px] uppercase font-black tracking-widest mt-3 border",
                          deal.status === 'paid' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                          deal.status === 'live' ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' :
                          'bg-primary/5 text-primary border-primary/20'
                        )}>
                          {deal.status}
                        </span>
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="text-center py-20 flex flex-col items-center">
                   <div className="w-24 h-24 bg-muted/20 border-2 border-dashed border-border/60 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner group transition-all">
                      <Search className="h-10 w-10 text-muted-foreground/20 group-hover:scale-110 transition-transform" />
                   </div>
                   <p className="text-sm text-muted-foreground/60 font-black uppercase tracking-[0.2em]">Node Idle: No deliverables scheduled</p>
                 </div>
               )}
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
