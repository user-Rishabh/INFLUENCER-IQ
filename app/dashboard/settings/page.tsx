'use client';

import { useState, useEffect } from 'react';
import { 
  User, 
  Bell, 
  Trash2, 
  LogOut, 
  Loader2, 
  ShieldAlert,
  Mail
} from 'lucide-react';
import { getChannels, signOut, deleteChannel } from '@/lib/supabase/actions';
import { Channel } from '@/lib/types';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';

export default function SettingsPage() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [userName, setUserName] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [isSendingTest, setIsSendingTest] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setUserName(user?.user_metadata?.name || '');
      
      const chData = await getChannels();
      setChannels(chData);
      setIsLoading(false);
    }
    loadData();
  }, [supabase.auth]);

  const handleUpdateProfile = async () => {
    setIsSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: { name: userName }
    });
    setIsSaving(false);
    if (!error) alert('Profile updated!');
  };

  const handleSendTestReminder = async () => {
    setIsSendingTest(true);
    try {
      const res = await fetch('/api/send-reminder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: user?.email,
          userName: userName,
          brandName: 'Test Brand',
          deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
          amount: 50000,
          deliverable: 'Test Integration',
          channelName: channels[0]?.name || 'Test Channel'
        })
      });
      const result = await res.json();
      if (result.success) alert('Test reminder sent to your email!');
      else alert('Failed: ' + result.error);
    } catch {
      alert('Error sending reminder');
    } finally {
      setIsSendingTest(false);
    }
  };

  const handleDeleteAllDeals = async () => {
    if (!user) return;
    if (confirm('Are you absolutely sure? This will delete all your brand deals permanently.')) {
        await supabase.from('deals').delete().eq('user_id', user.id);
        alert('All deals deleted.');
    }
  };

  if (isLoading) return <div className="p-8 animate-pulse space-y-8"><div className="h-64 bg-white/5 rounded-3xl"/><div className="h-64 bg-white/5 rounded-3xl"/></div>;

  return (
    <div className="max-w-4xl space-y-12">
      <div>
        <h1 className="text-4xl font-serif font-black mb-2">Settings</h1>
        <p className="text-white/40">Manage your profile, notifications and connected platforms.</p>
      </div>

      {/* PROFILE SECTION */}
      <section className="p-8 bg-zinc-900 border border-white/5 rounded-[2.5rem] space-y-8">
        <div className="flex items-center gap-3 text-gold">
          <User className="h-5 w-5" />
          <h3 className="text-xl font-serif font-bold text-white">Profile Settings</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Display Name</label>
            <input 
              type="text" 
              value={userName} 
              onChange={e => setUserName(e.target.value)}
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Email address</label>
            <input 
              type="text" 
              value={user?.email || ''} 
              disabled
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white/40 cursor-not-allowed"
            />
          </div>
        </div>

        <button 
          onClick={handleUpdateProfile}
          disabled={isSaving}
          className="px-8 py-3 bg-white text-luxury-black font-black rounded-xl hover:bg-gold transition-all disabled:opacity-50"
        >
          {isSaving ? 'SAVING...' : 'SAVE CHANGES'}
        </button>
      </section>

      {/* NOTIFICATIONS */}
      <section className="p-8 bg-zinc-900 border border-white/5 rounded-[2.5rem] space-y-8">
        <div className="flex items-center gap-3 text-gold">
          <Bell className="h-5 w-5" />
          <h3 className="text-xl font-serif font-bold text-white">Email Notifications</h3>
        </div>

        <div className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-2xl">
          <div>
            <p className="font-bold text-white mb-1">Enable deadline reminders</p>
            <p className="text-xs text-white/40">You&apos;ll receive an email 3 days before each deal deadline.</p>
          </div>
          <button 
            onClick={() => setReminderEnabled(!reminderEnabled)}
            className={cn(
              "w-12 h-6 rounded-full transition-all relative",
              reminderEnabled ? "bg-gold" : "bg-white/10"
            )}
          >
            <div className={cn(
              "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
              reminderEnabled ? "left-7" : "left-1"
            )} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between p-6 border border-dashed border-white/10 rounded-2xl">
            <div>
               <p className="text-sm font-bold text-white/60">Test your email configuration</p>
               <p className="text-[10px] text-white/20 uppercase tracking-widest">Sent to: {user?.email}</p>
            </div>
            <button 
                onClick={handleSendTestReminder}
                disabled={isSendingTest}
                className="flex items-center gap-2 px-6 py-2 bg-white/5 hover:bg-white/10 text-xs font-black rounded-full transition-all"
            >
                {isSendingTest ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                SEND TEST REMINDER
            </button>
        </div>
      </section>

      {/* CONNECTED CHANNELS */}
      <section className="p-8 bg-zinc-900 border border-white/5 rounded-[2.5rem] space-y-8">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-gold">
                <ShieldAlert className="h-5 w-5" />
                <h3 className="text-xl font-serif font-bold text-white">Connected Channels</h3>
            </div>
            <button className="text-[10px] font-black uppercase tracking-widest text-gold hover:underline">Add New</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {channels.map(ch => (
                <div key={ch.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black" style={{ backgroundColor: ch.color }}>{ch.name.charAt(0)}</div>
                        <div>
                            <p className="text-sm font-bold text-white">{ch.name}</p>
                            <p className="text-[10px] text-white/40 uppercase tracking-widest">{ch.platform} • {ch.handle}</p>
                        </div>
                    </div>
                    <button 
                         onClick={() => {
                             if(confirm('Delete channel?')) {
                                 deleteChannel(ch.id).then(() => setChannels(channels.filter(c => c.id !== ch.id)));
                             }
                         }}
                         className="p-2 text-white/10 hover:text-red-500 transition-colors"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
      </section>

      {/* DANGER ZONE */}
      <section className="p-8 bg-red-500/5 border border-red-500/10 rounded-[2.5rem] space-y-8">
        <div className="flex items-center gap-3 text-red-500">
          <ShieldAlert className="h-5 w-5" />
          <h3 className="text-xl font-serif font-bold">Danger Zone</h3>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
            <button 
                onClick={handleDeleteAllDeals}
                className="flex-1 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl hover:bg-red-500/20 transition-all text-left"
            >
                <Trash2 className="h-6 w-6 text-red-500 mb-2" />
                <p className="font-bold text-red-500 mb-1">Delete all deals</p>
                <p className="text-xs text-red-500/60">Permanently wipe your pipeline. This cannot be undone.</p>
            </button>
            <button 
                onClick={() => signOut().then(() => window.location.href = '/login')}
                className="flex-1 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all text-left group"
            >
                <LogOut className="h-6 w-6 text-white/20 group-hover:text-white transition-all mb-2" />
                <p className="font-bold text-white mb-1">Sign out of InfluencerIQ</p>
                <p className="text-xs text-white/40">Securely end your current session.</p>
            </button>
        </div>
      </section>
    </div>
  );
}
