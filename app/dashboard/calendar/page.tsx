'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Info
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

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-black">{format(currentMonth, 'MMMM yyyy')}</h1>
          <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Delivery Schedule</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={prevMonth} className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-white/40 hover:text-white">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => setCurrentMonth(new Date())} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all">
            Today
          </button>
          <button onClick={nextMonth} className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-white/40 hover:text-white">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="grid grid-cols-7 mb-4">
        {days.map(day => (
          <div key={day} className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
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
              "relative min-h-[140px] border border-white/5 p-3 transition-all cursor-pointer",
              !isCurrentMonth ? "opacity-20" : "opacity-100",
              isToday ? "bg-gold/5" : "hover:bg-white/[0.02]",
              isSelected && "ring-2 ring-inset ring-gold/40 z-10"
            )}
            onClick={() => setSelectedDate(cloneDay)}
          >
             {isToday && <div className="absolute top-0 left-0 w-full h-[2px] bg-gold" />}
             
             <div className="flex justify-between items-start mb-2">
               <span className={cn(
                 "text-xs font-bold",
                 isToday ? "text-gold" : isCurrentMonth ? "text-white/60" : "text-white/10"
               )}>
                 {formattedDate}
               </span>
             </div>

             <div className="space-y-1.5 h-[100px] overflow-hidden">
               {dayDeals.map(deal => {
                  const diff = differenceInDays(new Date(deal.deadline), new Date());
                  const colorClass = deal.status === 'paid' ? 'bg-green-500/20 text-green-500' :
                                    diff < 0 ? 'bg-red-500/20 text-red-500' :
                                    diff <= 7 ? 'bg-amber-500/20 text-amber-500' : 'bg-gold/20 text-gold';
                  
                  return (
                    <div 
                      key={deal.id}
                      className={cn(
                        "px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider truncate border border-white/5",
                        colorClass
                      )}
                    >
                      {deal.brand_name}
                    </div>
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
    return <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">{rows}</div>;
  };

  if (isLoading) return <div className="animate-pulse flex flex-col items-center justify-center min-h-[400px]">
    <div className="h-64 w-full bg-white/5 rounded-3xl" />
  </div>;

  return (
    <div className="space-y-4">
      {renderHeader()}
      {renderDays()}
      {renderCells()}

      <AnimatePresence>
        {selectedDate && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-[#0d0f12] border border-white/10 rounded-3xl p-6 shadow-2xl z-50 backdrop-blur-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold text-white">{format(selectedDate, 'do MMMM')}</h3>
              <button 
                onClick={() => setSelectedDate(null)}
                className="text-white/20 hover:text-white text-xs font-black uppercase tracking-widest"
              >
                Close
              </button>
            </div>

            <div className="space-y-4">
               {deals.filter(d => isSameDay(new Date(d.deadline), selectedDate)).length > 0 ? (
                 deals.filter(d => isSameDay(new Date(d.deadline), selectedDate)).map(deal => (
                   <div key={deal.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:border-gold/30 transition-all">
                     <div>
                       <p className="font-serif font-bold text-white group-hover:text-gold transition-colors">{deal.brand_name}</p>
                       <p className="text-xs text-white/40">{deal.deliverable}</p>
                     </div>
                     <div className="text-right">
                        <p className="font-serif font-bold text-gold">₹{(deal.amount / 1000).toFixed(0)}k</p>
                        <p className="text-[10px] text-white/30 uppercase font-black">{deal.status}</p>
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="text-center py-6">
                   <Info className="h-8 w-8 text-white/10 mx-auto mb-2" />
                   <p className="text-sm text-white/40">No deliverables scheduled for this date.</p>
                 </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
