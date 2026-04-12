'use client';

import { useState, useEffect } from 'react';
import { 
  User, 
  Bell, 
  Trash2, 
  LogOut, 
  Loader2, 
  ShieldAlert,
  Mail,
  Zap,
  Globe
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

  if (isLoading) return (
    <div className="max-w-4xl space-y-12 animate-pulse pb-20">
      <div className="h-20 w-1/3 bg-muted/20 rounded-3xl" />
      <div className="h-64 bg-muted/10 rounded-[2.5rem]" />
      <div className="h-64 bg-muted/10 rounded-[2.5rem]" />
    </div>
  );

  return (
    <div className="max-w-4xl space-y-12 pb-24 px-4 overflow-x-hidden">
      <div>
        <h1 className="text-4xl font-serif font-black text-foreground mb-3 tracking-tight">System Configuration</h1>
        <p className="text-muted-foreground/60 font-medium max-w-lg uppercase text-[10px] font-black tracking-[0.2em] mb-1">Manage your executive profile and protocol settings.</p>
      </div>

      {/* PROFILE SECTION */}
      <section className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl space-y-10 group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
          <User className="h-24 w-24" />
        </div>
        
        <div className="flex items-center gap-4 text-primary">
          <div className="p-2 bg-primary/10 rounded-xl">
             <User className="h-5 w-5" />
          </div>
          <h3 className="text-2xl font-serif font-black text-foreground tracking-tight">Identity Intelligence</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 px-1">Display Descriptor</label>
            <input 
              type="text" 
              value={userName} 
              onChange={e => setUserName(e.target.value)}
              className="w-full px-6 py-4 bg-muted/30 border border-border/50 rounded-2xl text-foreground focus:outline-none focus:border-primary transition-all font-bold placeholder:text-muted-foreground/20"
              placeholder="Your Name"
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 px-1">Mail Endpoint</label>
            <input 
              type="text" 
              value={user?.email || ''} 
              disabled
              className="w-full px-6 py-4 bg-muted/10 border border-border/20 rounded-2xl text-muted-foreground/40 cursor-not-allowed font-bold"
            />
          </div>
        </div>

        <button 
          onClick={handleUpdateProfile}
          disabled={isSaving}
          className="px-10 py-4 bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:opacity-90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 active:scale-95"
        >
          {isSaving ? 'Synchronizing...' : 'Update Identity'}
        </button>
      </section>

      {/* NOTIFICATIONS */}
      <section className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl space-y-10 group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
          <Globe className="h-24 w-24" />
        </div>

        <div className="flex items-center gap-4 text-primary">
          <div className="p-2 bg-primary/10 rounded-xl">
             <Bell className="h-5 w-5" />
          </div>
          <h3 className="text-2xl font-serif font-black text-foreground tracking-tight">Notification Protocols</h3>
        </div>

        <div className="flex items-center justify-between p-8 bg-muted/20 border border-border/40 rounded-[2rem] transition-all hover:border-primary/20">
          <div>
            <p className="font-serif font-black text-xl text-foreground mb-1">Autonomous Deal Reminders</p>
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Reminders trigger automatically 72 hours before deadlines.</p>
          </div>
          <button 
            onClick={() => setReminderEnabled(!reminderEnabled)}
            className={cn(
              "w-14 h-7 rounded-full transition-all relative",
              reminderEnabled ? "bg-primary shadow-[0_0_15px_rgba(197,160,89,0.3)]" : "bg-muted-foreground/20"
            )}
          >
            <div className={cn(
              "absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-md",
              reminderEnabled ? "left-8" : "left-1"
            )} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between p-8 border border-dashed border-border rounded-[2rem] bg-background/40">
            <div>
               <p className="text-xs font-black uppercase tracking-widest text-foreground/60 mb-1">Verify Email Infrastructure</p>
               <p className="text-[10px] text-muted-foreground/30 font-black uppercase tracking-widest leading-loose">The background worker runs autonomouslyEvery 24h. Use this for manual validation.</p>
            </div>
            <button 
                onClick={handleSendTestReminder}
                disabled={isSendingTest}
                className="flex items-center gap-3 px-8 py-3 bg-primary/20 hover:bg-primary/30 text-primary font-black uppercase tracking-widest text-[9px] rounded-xl transition-all shadow-sm border border-primary/20 active:scale-95"
            >
                {isSendingTest ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                Execute Validation Call
            </button>
        </div>
      </section>

      {/* CONNECTED CHANNELS */}
      <section className="p-10 bg-card border border-border rounded-[3rem] shadow-2xl backdrop-blur-3xl space-y-10 group relative overflow-hidden">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-primary">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-serif font-black text-foreground tracking-tight">Market Identity Presence</h3>
            </div>
            <button className="text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:underline underline-offset-8 transition-all">Expand Presence</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
            {channels.map(ch => (
                <div key={ch.id} className="p-6 bg-muted/20 border border-border/40 rounded-3xl flex items-center justify-between group/item hover:border-primary/40 transition-all duration-300">
                    <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-black shadow-lg text-primary" style={{ backgroundColor: `${ch.color}15`, border: `1px solid ${ch.color}30` }}>{ch.name.charAt(0)}</div>
                        <div>
                            <p className="text-lg font-serif font-black text-foreground tracking-tight">{ch.name}</p>
                            <p className="text-[9px] text-muted-foreground/40 font-bold uppercase tracking-widest mt-0.5">{ch.platform}</p>
                        </div>
                    </div>
                    <button 
                         onClick={() => {
                             if(confirm('Terminate this market identity?')) {
                                 deleteChannel(ch.id).then(() => setChannels(channels.filter(c => c.id !== ch.id)));
                             }
                         }}
                         className="p-3 text-muted-foreground/10 group-hover/item:text-red-500/60 transition-colors hover:bg-red-500/5 rounded-xl"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
      </section>

      {/* DANGER ZONE */}
      <section className="p-10 bg-red-500/5 border border-red-500/10 rounded-[3rem] space-y-10 relative overflow-hidden">
        <div className="flex items-center gap-4 text-red-500">
           <div className="p-2 bg-red-500/10 rounded-xl">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h3 className="text-2xl font-serif font-black tracking-tight">Critical Security Tier</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button 
                onClick={handleDeleteAllDeals}
                className="group p-8 bg-card border border-red-500/10 rounded-[2.5rem] hover:border-red-500/40 hover:bg-red-500/[0.03] transition-all text-left shadow-sm"
            >
                <div className="p-3 bg-red-500/10 w-fit rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <Trash2 className="h-6 w-6 text-red-500" />
                </div>
                <p className="font-serif font-black text-2xl text-red-500 mb-2 tracking-tight">Purge All Intelligence</p>
                <p className="text-[10px] font-black uppercase text-red-500/40 tracking-widest leading-relaxed">Irrecoverable wipe of all pipeline data and historical performance metrics.</p>
            </button>
            <button 
                onClick={() => signOut().then(() => window.location.href = '/login')}
                className="group p-8 bg-card border border-border rounded-[2.5rem] hover:bg-muted/50 transition-all text-left shadow-sm"
            >
                <div className="p-3 bg-muted w-fit rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <LogOut className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="font-serif font-black text-2xl text-foreground mb-2 tracking-tight">Terminate Current Node</p>
                <p className="text-[10px] font-black uppercase text-muted-foreground/40 tracking-widest leading-relaxed">Securely authorize session closure and end the current executive connection.</p>
            </button>
        </div>
      </section>
    </div>
  );
}
