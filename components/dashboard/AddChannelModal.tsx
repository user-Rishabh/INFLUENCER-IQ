'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Play, Camera, Bird, type LucideIcon } from 'lucide-react';
import { createChannel } from '@/lib/supabase/actions';
import { cn } from '@/lib/utils';

interface AddChannelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const PRESET_COLORS = [
  { name: 'Gold', value: '#D4AF37' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Purple', value: '#a855f7' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Teal', value: '#14b8a6' },
];

export default function AddChannelModal({ isOpen, onClose, onSuccess }: AddChannelModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    platform: 'youtube',
    handle: '',
    color: '#D4AF37'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await createChannel(formData as { name: string; platform: 'youtube' | 'instagram' | 'twitter'; handle: string; color: string });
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
            className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-[#0d0f12] border border-white/10 rounded-3xl p-8 z-[110] shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-serif font-black text-white">Add Channel</h2>
                <p className="text-sm text-white/40">Connect a new content stream to your dashboard.</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-all text-white/20 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-3">Platform</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'youtube', label: 'YouTube', icon: Play, color: 'text-red-500' },
                    { id: 'instagram', label: 'Instagram', icon: Camera, color: 'text-purple-500' },
                    { id: 'twitter', label: 'Twitter', icon: Bird, color: 'text-blue-400' },
                  ].map((platform: { id: string; label: string; icon: LucideIcon; color: string }) => (
                    <button
                      key={platform.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, platform: platform.id as 'youtube' | 'instagram' | 'twitter' }))}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                        formData.platform === platform.id 
                          ? "bg-white/10 border-gold" 
                          : "bg-white/5 border-white/5 hover:border-white/20"
                      )}
                    >
                      <platform.icon className={cn("h-6 w-6", platform.color)} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{platform.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Channel Name</label>
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="e.g. TechRaj Main, Lifestyle Shorts"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Handle / Username</label>
                <input 
                  required
                  type="text"
                  value={formData.handle}
                  onChange={e => setFormData(prev => ({ ...prev, handle: e.target.value }))}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="e.g. @techraj"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-3">Theme Color</label>
                <div className="flex gap-3">
                  {PRESET_COLORS.map(color => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all transform hover:scale-110",
                        formData.color === color.value ? "border-white scale-110" : "border-transparent"
                      )}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gold text-luxury-black font-black font-serif rounded-xl hover:bg-gold-light transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'ADD CHANNEL'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
