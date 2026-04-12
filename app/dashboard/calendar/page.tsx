'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Info,
  Calendar as CalendarIcon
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

export default function CalendarPage() {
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

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <CalendarIcon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-serif font-black tracking-tight">{format(currentMonth, 'MMMM yyyy')}</h1>
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em] mt-1">Delivery Management Protocol</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={prevMonth} className="p-3 bg-card border border-border rounded-xl hover:bg-muted transition-all text-muted-foreground hover:text-foreground shadow-sm active:scale-95">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setCurrentMonth(new Date())} 
            className="px-6 py-3 bg-card border border-border rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted transition-all shadow-sm active:scale-95"
          >
            Present
          </button>
          <button onClick={nextMonth} className="p-3 bg-card border border-border rounded-xl hover:bg-muted transition-all text-muted-foreground hover:text-foreground shadow-sm active:scale-95">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="grid grid-cols-7 mb-4 px-2">
        {days.map(day => (
          <div key={day} className="text-center text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40">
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
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        const dayDeals = deals.filter(d => isSameDay(new Date(d.deadline), cloneDay));
        const isToday = isSameDay(day, new Date());
        const isSelected = selectedDate && isSameDay(day, selectedDate);
        const isCurrentMonth = isSameMonth(day, monthStart);

        days.push(
          <div
            key={day.toString()}
            className={cn(
              "relative min-h-[140px] border border-border/40 p-3 transition-all cursor-pointer group",
              !isCurrentMonth ? "bg-muted/10 opacity-30" : "bg-card/40 hover:bg-muted/30",
              isToday && "bg-primary/5",
              isSelected && "ring-2 ring-inset ring-primary/40 z-10"
            )}
            onClick={() => setSelectedDate(cloneDay)}
          >
             {isToday && <div className="absolute top-0 left-0 w-full h-[3px] bg-primary shadow-[0_2px_10px_rgba(197,160,89,0.3)]" />}
             
             <div className="flex justify-between items-start mb-3">
               <span className={cn(
                 "text-xs font-black tracking-tighter",
                 isToday ? "text-primary text-sm" : isCurrentMonth ? "text-foreground/80" : "text-muted-foreground/30"
               )}>
                 {formattedDate}
               </span>
               {dayDeals.length > 0 && (
                 <div className="w-1.5 h-1.5 rounded-full bg-primary" />
               )}
             </div>

             <div className="space-y-1.5 max-h-[100px] overflow-hidden">
               {dayDeals.map(deal => {
                  const health = 80; // Placeholder or compute
                  const colorClass = deal.status === 'paid' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                                    deal.status === 'live' ? 'bg-purple-500/10 text-purple-600 border-purple-500/20' :
                                    'bg-primary/10 text-primary border-primary/20';
                  
                  return (
                    <motion.div 
                      key={deal.id}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        "px-2 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider truncate border shadow-sm",
                        colorClass
                      )}
                    >
                      {deal.brand_name}
                    </motion.div>
                  );
               })}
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
    return <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-3xl">{rows}</div>;
  };

  if (isLoading) return (
    <div className="animate-pulse space-y-12">
      <div className="h-20 w-1/3 bg-muted/20 rounded-3xl" />
      <div className="h-[600px] w-full bg-muted/20 rounded-[2.5rem]" />
    </div>
  );

  return (
    <div className="space-y-6 pb-20">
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
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setSelectedDate(null)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-12 left-1/2 transform -translate-x-1/2 w-full max-w-lg bg-card border border-border rounded-[3rem] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] z-50 backdrop-blur-3xl"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-3xl font-serif font-black text-foreground tracking-tight">{format(selectedDate, 'do MMMM')}</h3>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-1">Daily Protocol Summary</p>
              </div>
              <button 
                onClick={() => setSelectedDate(null)}
                className="p-3 hover:bg-muted rounded-full transition-all text-muted-foreground hover:text-foreground"
              >
                <ChevronLeft className="h-6 w-6 rotate-[-45deg]" />
              </button>
            </div>

            <div className="space-y-6">
               {deals.filter(d => isSameDay(new Date(d.deadline), selectedDate)).length > 0 ? (
                 deals.filter(d => isSameDay(new Date(d.deadline), selectedDate)).map(deal => (
                   <div key={deal.id} className="p-6 bg-muted/30 border border-border rounded-3xl flex items-center justify-between group hover:border-primary/40 transition-all shadow-sm">
                     <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center font-black text-primary shadow-inner">
                          {deal.brand_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-serif font-black text-xl text-foreground group-hover:text-primary transition-colors">{deal.brand_name}</p>
                          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{deal.deliverable}</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="font-serif font-black text-2xl text-primary">₹{(deal.amount / 1000).toFixed(0)}k</p>
                        <span className="inline-block px-3 py-1 rounded-lg bg-primary/5 border border-primary/10 text-[9px] text-primary uppercase font-black tracking-widest mt-1">
                          {deal.status}
                        </span>
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="text-center py-12 flex flex-col items-center">
                   <div className="w-20 h-20 bg-muted/20 border border-dashed border-muted-foreground/30 rounded-full flex items-center justify-center mb-6">
                      <Info className="h-10 w-10 text-muted-foreground/20" />
                   </div>
                   <p className="text-sm text-muted-foreground/60 font-medium">No deliverables scheduled for this date.</p>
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
