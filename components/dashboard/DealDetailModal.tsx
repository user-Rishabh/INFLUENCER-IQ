'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Calendar, 
  IndianRupee, 
  Zap, 
  Bot, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Terminal,
  Target
} from 'lucide-react';
import { Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { computeHealthScore } from '@/lib/supabase/actions';

interface DealDetailModalProps {
  deal: Deal | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DealDetailModal({ deal, isOpen, onClose }: DealDetailModalProps) {
  if (!deal) return null;

  const health = computeHealthScore(deal);
  
  const getNextSteps = (status: string) => {
    switch (status) {
      case 'pitched':
        return [
          { task: "Follow up on strategy brief", priority: "High" },
          { task: "Confirm attribution links", priority: "Medium" }
        ];
      case 'negotiating':
        return [
          { task: "Finalize contract valuation", priority: "Critical" },
          { task: "Review legal compliance clauses", priority: "High" }
        ];
      case 'live':
        return [
          { task: "Upload content for review", priority: "Critical" },
          { task: "Monitor engagement telemetry", priority: "Medium" }
        ];
      case 'paid':
        return [
          { task: "Archive asset documentation", priority: "Low" },
          { task: "Prepare performance summary", priority: "Medium" }
        ];
      default:
        return [];
    }
  };

  const steps = getNextSteps(deal.status);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/60 backdrop-blur-xl z-[100]"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-10 pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="w-full max-w-[900px] max-h-[90vh] bg-card border border-border/50 rounded-[3rem] shadow-[0_64px_128px_-16px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col pointer-events-auto relative"
            >
            {/* Header */}
            <div className="p-10 pb-0 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 text-primary mb-4">
                  <div className="p-2 bg-primary/10 rounded-xl">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Node Inspection Protocol</span>
                </div>
                <h2 className="text-5xl font-serif font-black tracking-tight leading-tight">{deal.brand_name}</h2>
                <p className="text-sm text-muted-foreground/60 mt-3 font-medium uppercase tracking-widest">{deal.deliverable}</p>
              </div>
              <button 
                onClick={onClose}
                className="p-4 bg-muted/20 hover:bg-muted/40 rounded-2xl transition-all"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="p-10 flex-1 overflow-y-auto custom-scrollbar space-y-12">
              {/* Intelligence Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 bg-muted/20 rounded-[2.5rem] border border-border/40">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 mb-3">Integrity Score</p>
                  <div className="flex items-end gap-3">
                    <span className={cn("text-5xl font-serif font-black", health >= 80 ? "text-green-500" : health >= 50 ? "text-primary" : "text-red-500")}>
                      {health}
                    </span>
                    <span className="text-xs font-black text-muted-foreground/40 mb-1.5 mb-2 uppercase tracking-tighter">/ 100</span>
                  </div>
                </div>
                <div className="p-8 bg-muted/20 rounded-[2.5rem] border border-border/40">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 mb-3">Valuation</p>
                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-6 w-6 text-primary" />
                    <span className="text-4xl font-serif font-black tracking-tight italic">₹{(deal.amount / 1000).toFixed(0)}k</span>
                  </div>
                </div>
                <div className="p-8 bg-muted/20 rounded-[2.5rem] border border-border/40">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 mb-3">Target Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-primary" />
                    <span className="text-xl font-black tracking-tight">{new Date(deal.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>

              {/* Execution Intelligence */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="flex items-center gap-3">
                    <Bot className="h-5 w-5 text-primary" />
                    <h3 className="text-[12px] font-black uppercase tracking-[0.2em]">Next Ops Intelligence</h3>
                  </div>
                  <div className="space-y-4">
                    {steps.map((step, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-card border border-border/40 rounded-2xl group hover:border-primary/40 transition-all shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                            <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                          </div>
                          <span className="text-sm font-black tracking-tight">{step.task}</span>
                        </div>
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md",
                          step.priority === 'Critical' ? "bg-red-500/10 text-red-500" : "bg-primary/10 text-primary"
                        )}>
                          {step.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <h3 className="text-[12px] font-black uppercase tracking-[0.2em]">Current Status Brief</h3>
                  </div>
                  <div className="p-8 bg-primary/5 border border-primary/20 rounded-[2.5rem] relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform">
                        <Target className="h-32 w-32" />
                     </div>
                     <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                           <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                           <span className="text-[10px] font-black uppercase tracking-widest text-primary">Live Protocol</span>
                        </div>
                        <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                          The system is currently monitoring the <span className="text-primary font-black">{deal.status}</span> stage. 
                          All security protocols are synchronized. Please ensure the next steps are addressed within the <span className="font-black italic">T-minus 72h</span> window to maintain 100% integrity.
                        </p>
                     </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-10 bg-muted/20 border-t border-border/40 flex justify-between items-center">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                     <CheckCircle2 className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">Status</p>
                    <p className="text-xs font-black uppercase text-foreground">{deal.status}</p>
                  </div>
               </div>
               <button className="px-10 py-5 bg-primary text-primary-foreground font-black uppercase tracking-widest rounded-2xl hover:opacity-90 transition-all shadow-xl shadow-primary/20 text-[11px] active:scale-95">
                  Update Protocol
               </button>
            </div>
          </motion.div>
        </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
