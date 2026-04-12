'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Star } from 'lucide-react';
import { createChannel } from '@/lib/supabase/actions';
import { cn } from '@/lib/utils';

interface AddChannelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const COLORS = ['#D4AF37', '#ef4444', '#a855f7', '#3b82f6', '#22c55e', '#14b8a6'];

export default function AddChannelModal({ isOpen, onClose, onSuccess }: AddChannelModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    handle: '',
    platform: 'youtube' as 'youtube' | 'instagram' | 'twitter',
    color: '#D4AF37'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await createChannel(formData);
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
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
            className="fixed inset-0 m-auto w-full max-w-md h-fit overflow-y-auto bg-card/60 backdrop-blur-3xl border border-white/20 dark:border-white/5 rounded-[2.5rem] p-10 z-[110] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.4)]"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-serif font-black text-foreground tracking-tight">Channel Setup</h2>
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] mt-1">Initialize secondary market identity</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-muted/50 rounded-full transition-all text-muted-foreground hover:text-foreground">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Identity Handle</label>
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-6 py-4 bg-muted/40 border border-border/50 rounded-2xl text-foreground focus:outline-none focus:border-[#6366f1] transition-all placeholder:text-muted-foreground/30 font-bold"
                  placeholder="e.g. Rishabh's Tech Lab"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Market ID (Handle)</label>
                <input 
                  required
                  type="text"
                  value={formData.handle}
                  onChange={e => setFormData(prev => ({ ...prev, handle: e.target.value }))}
                  className="w-full px-6 py-4 bg-muted/40 border border-border/50 rounded-2xl text-foreground focus:outline-none focus:border-[#6366f1] transition-all placeholder:text-muted-foreground/30 font-bold"
                  placeholder="@yourbrand"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Vertical / Platform</label>
                <select 
                  value={formData.platform}
                  onChange={e => setFormData(prev => ({ ...prev, platform: e.target.value as 'youtube' | 'instagram' | 'twitter' }))}
                  className="w-full px-6 py-4 bg-muted/40 border border-border/50 rounded-2xl text-foreground focus:outline-none focus:border-[#6366f1] transition-all appearance-none [color-scheme:dark] font-bold"
                >
                  <option value="youtube">YouTube Executive</option>
                  <option value="instagram">Instagram Display</option>
                  <option value="twitter">X / Twitter Brief</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 mb-2.5">Visual Protocol (Color)</label>
                <div className="flex gap-4 p-4 bg-muted/20 border border-border/30 rounded-2xl">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, color: c }))}
                      className={cn(
                        "w-8 h-8 rounded-xl transition-all border-4",
                        formData.color === c ? "border-[#6366f1] scale-110 shadow-lg" : "border-transparent opacity-50 hover:opacity-100"
                      )}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-[#6366f1] text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl shadow-[#6366f1]/20 mt-2"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                  <>
                    <Star className="h-4 w-4 fill-current" />
                    Authorize Identity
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
