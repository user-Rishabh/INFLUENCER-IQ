'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, IndianRupee } from 'lucide-react';
import { getChannels, createDeal } from '@/lib/supabase/actions';
import { Channel } from '@/lib/types';

interface AddDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddDealModal({ isOpen, onClose, onSuccess }: AddDealModalProps) {
  const [channels, setChannels] = useState<Channel[]>([]);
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
      const data = await getChannels();
      setChannels(data);
      if (data.length > 0) {
        setFormData(prev => ({ ...prev, channel_id: data[0].id }));
      }
    }
    if (isOpen) loadChannels();
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await createDeal({
        ...formData,
        amount: Number(formData.amount),
      });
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
            className="fixed inset-0 m-auto w-full max-w-xl h-fit max-h-[90vh] overflow-y-auto bg-[#0d0f12] border border-white/10 rounded-3xl p-8 z-[110] shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-serif font-black text-white">Add New Deal</h2>
                <p className="text-sm text-white/40">Enter the details of your brand collaboration.</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-all text-white/20 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Brand Name</label>
                  <input 
                    required
                    type="text"
                    value={formData.brand_name}
                    onChange={e => setFormData(prev => ({ ...prev, brand_name: e.target.value }))}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="e.g. Samsung, Nike, Adobe"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Deliverable</label>
                  <input 
                    required
                    type="text"
                    value={formData.deliverable}
                    onChange={e => setFormData(prev => ({ ...prev, deliverable: e.target.value }))}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="e.g. 60s YouTube Integration, IG Reel"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Amount (₹)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                    <input 
                      required
                      type="number"
                      value={formData.amount}
                      onChange={e => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                      className="w-full pl-12 pr-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="50000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Deadline</label>
                  <input 
                    required
                    type="date"
                    value={formData.deadline}
                    onChange={e => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Status</label>
                  <select 
                    value={formData.status}
                    onChange={e => setFormData(prev => ({ ...prev, status: e.target.value as 'pitched' | 'negotiating' | 'live' | 'paid' }))}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option value="pitched">Pitched</option>
                    <option value="negotiating">Negotiating</option>
                    <option value="live">Live</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Channel</label>
                  <select 
                    required
                    value={formData.channel_id}
                    onChange={e => setFormData(prev => ({ ...prev, channel_id: e.target.value }))}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    {channels.map(ch => (
                      <option key={ch.id} value={ch.id}>{ch.name}</option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Notes</label>
                  <textarea 
                    value={formData.notes}
                    onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors min-h-[100px]"
                    placeholder="Contract details, key points, etc."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gold text-luxury-black font-black font-serif rounded-xl hover:bg-gold-light transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'CREATE DEAL'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
