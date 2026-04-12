'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, IndianRupee, Zap } from 'lucide-react';
import { getChannels, createDeal } from '@/lib/supabase/actions';
import { Channel } from '@/lib/types';

interface AddDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddDealModal({ isOpen, onClose, onSuccess }: AddDealModalProps) {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    brand_name: '',
    deliverable: '',
    amount: '',
    deadline: '',
    status: 'pitched' as 'pitched' | 'negotiating' | 'live' | 'paid',
    channel_id: '',
    notes: ''
  });

  useEffect(() => {
    async function loadChannels() {
      try {
        const data = await getChannels();
        setChannels(data);
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, channel_id: data[0].id }));
        }
      } catch (err) {
        console.error("Failed to load channels", err);
      }
    }
    if (isOpen) {
      setError(null);
      loadChannels();
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.channel_id) {
        setError("Please select a channel. If you don't have one, create it first.");
        return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await createDeal({
        ...formData,
        amount: Number(formData.amount),
      });
      onSuccess();
      onClose();
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to create deal. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-xl h-fit max-h-[90vh] overflow-y-auto bg-card/60 backdrop-blur-2xl border border-white/20 dark:border-white/5 rounded-3xl p-10 z-[110] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)]"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-serif font-black text-foreground tracking-tight">Executive Deal Entry</h2>
                <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mt-1">Configure your brand collaboration</p>
              </div>
              <button type="button" onClick={onClose} className="p-2 hover:bg-muted/50 rounded-full transition-all text-muted-foreground hover:text-foreground">
                <X className="h-6 w-6" />
              </button>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl font-bold uppercase tracking-wider text-center"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Brand Identity</label>
                  <input 
                    required
                    type="text"
                    value={formData.brand_name}
                    onChange={e => setFormData(prev => ({ ...prev, brand_name: e.target.value }))}
                    className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-bold"
                    placeholder="e.g. Samsung, Nike, Adobe"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Specific Deliverable</label>
                  <input 
                    required
                    type="text"
                    value={formData.deliverable}
                    onChange={e => setFormData(prev => ({ ...prev, deliverable: e.target.value }))}
                    className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-bold"
                    placeholder="e.g. 60s YouTube Integration, IG Reel"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Agreed Amount (₹)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                    <input 
                      required
                      type="number"
                      value={formData.amount}
                      onChange={e => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                      className="w-full pl-14 pr-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted-foreground/30 font-bold"
                      placeholder="50000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Fulfillment Deadline</label>
                  <input 
                    required
                    type="date"
                    value={formData.deadline}
                    onChange={e => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                    className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all [color-scheme:dark] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Executive Status</label>
                  <select 
                    value={formData.status}
                    onChange={e => setFormData(prev => ({ ...prev, status: e.target.value as 'pitched' | 'negotiating' | 'live' | 'paid' }))}
                    className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all appearance-none [color-scheme:dark] font-bold"
                  >
                    <option value="pitched" className="bg-card text-foreground">Pitched</option>
                    <option value="negotiating" className="bg-card text-foreground">Negotiating</option>
                    <option value="live" className="bg-card text-foreground">Live</option>
                    <option value="paid" className="bg-card text-foreground">Paid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Distribution Channel</label>
                  <select 
                    required
                    value={formData.channel_id}
                    onChange={e => setFormData(prev => ({ ...prev, channel_id: e.target.value }))}
                    className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all appearance-none [color-scheme:dark] font-bold"
                  >
                    {channels.map(ch => (
                      <option key={ch.id} value={ch.id} className="bg-card text-foreground">{ch.name}</option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Contract Intelligence (Notes)</label>
                  <textarea 
                    value={formData.notes}
                    onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all min-h-[120px] placeholder:text-muted-foreground/30 font-bold"
                    placeholder="Key campaign goals, specific hashtags, contract links..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] text-xs rounded-xl hover:opacity-90 transition-all transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 mt-4 shadow-2xl shadow-primary/20"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                  <>
                    <Zap className="h-4 w-4 fill-current" />
                    Finalize Deal Creation
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
