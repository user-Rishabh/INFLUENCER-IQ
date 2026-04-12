'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  List, 
  Calendar, 
  TrendingUp, 
  BarChart3, 
  Plus, 
  LogOut, 
  ChevronDown,
  Play,
  Camera,
  Bird,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { signOut, getChannels } from '@/lib/supabase/actions';
import { Channel } from '@/lib/types';
import AddDealModal from './AddDealModal';
import AddChannelModal from './AddChannelModal';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [isChannelOpen, setIsChannelOpen] = useState(false);
  const [isAddDealOpen, setIsAddDealOpen] = useState(false);
  const [isAddChannelOpen, setIsAddChannelOpen] = useState(false);

  useEffect(() => {
    async function loadChannels() {
      try {
        const data = await getChannels();
        setChannels(data);
        if (data.length > 0 && !selectedChannel) {
          setSelectedChannel(data[0]);
        }
      } catch (err) {
        console.error('Failed to load channels', err);
      }
    }
    loadChannels();
  }, [selectedChannel]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error('Sign out failed', err);
    }
  };

  const refreshData = () => {
    router.refresh();
    // Re-fetch channels
    getChannels().then(setChannels);
  };

  const navItems = [
    { label: 'Dashboard', items: [
      { name: 'Board', icon: LayoutDashboard, href: '/dashboard/board' },
      { name: 'All Deals', icon: List, href: '/dashboard/deals' },
    ]},
    { label: 'Manage', items: [
      { name: 'Calendar', icon: Calendar, href: '/dashboard/calendar' },
      { name: 'Earnings', icon: TrendingUp, href: '/dashboard/earnings' },
    ]},
    { label: 'Analytics', items: [
      { name: 'Reports', icon: BarChart3, href: '/dashboard/reports' },
    ]},
    { label: 'System', items: [
      { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
    ]},
  ];

  return (
    <div className="flex min-h-screen bg-[#07080a] text-white">
      {/* SIDEBAR */}
      <aside className="w-[220px] fixed h-screen bg-[#0d0f12] border-r border-white/5 flex flex-col z-40">
        <div className="h-[58px] flex items-center px-6 border-b border-white/5">
           <Link href="/" className="text-xl font-serif font-bold tracking-tighter">
            Influencer<span className="text-gold">IQ</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-8 mt-4">
          {navItems.map((section) => (
            <div key={section.label}>
              <div className="text-[10px] font-black uppercase tracking-widest text-white/20 px-3 mb-3">
                {section.label}
              </div>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group",
                        isActive 
                          ? "bg-gold/10 text-gold" 
                          : "text-white/40 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <item.icon className={cn("h-4 w-4", isActive ? "text-gold" : "text-white/20 group-hover:text-white/40")} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2 w-full text-sm text-white/40 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-all"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-[220px]">
        {/* TOPBAR */}
        <header className="h-[58px] sticky top-0 bg-[#07080a]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 z-30">
          <div className="flex items-center gap-4">
            {/* Channel Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsChannelOpen(!isChannelOpen)}
                className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
              >
                {selectedChannel ? (
                  <>
                    <div className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: selectedChannel.color || '#D4AF37' }}>
                      {selectedChannel.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{selectedChannel.name}</span>
                  </>
                ) : (
                  <span className="text-sm text-white/40">Select Channel</span>
                )}
                <ChevronDown className={cn("h-3 w-3 text-white/40 transition-transform", isChannelOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isChannelOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsChannelOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-[#0d0f12] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-2 space-y-1">
                        {channels.map((ch) => (
                          <button
                            key={ch.id}
                            onClick={() => {
                              setSelectedChannel(ch);
                              setIsChannelOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-all text-left"
                          >
                            <div className="w-8 h-8 rounded-md flex items-center justify-center font-bold" style={{ backgroundColor: ch.color }}>
                              {ch.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{ch.name}</p>
                              <p className="text-[10px] text-white/30 uppercase tracking-widest">{ch.platform}</p>
                            </div>
                            {ch.platform === 'youtube' && <Play className="h-3 w-3 text-red-500" />}
                            {ch.platform === 'instagram' && <Camera className="h-3 w-3 text-purple-500" />}
                            {ch.platform === 'twitter' && <Bird className="h-3 w-3 text-blue-400" />}
                          </button>
                        ))}
                        <button 
                           onClick={() => {
                             setIsChannelOpen(false);
                             setIsAddChannelOpen(true);
                           }}
                           className="w-full flex items-center gap-3 p-2 rounded-lg text-gold hover:bg-gold/5 transition-all text-left text-xs font-bold"
                        >
                          <Plus className="h-4 w-4" />
                          Add new channel
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAddDealOpen(true)}
              className="bg-gold hover:bg-gold-light text-luxury-black text-xs font-black px-4 py-2 rounded-full flex items-center gap-2 transition-all transform active:scale-95"
            >
              <Plus className="h-4 w-4" />
              ADD DEAL
            </button>
            
            <div className="h-8 w-px bg-white/10 mx-2" />

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-white">Agentic User</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">Creator</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light p-[1px]">
                 <div className="w-full h-full rounded-full bg-[#0d0f12] flex items-center justify-center text-[10px] font-black">
                   AU
                 </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>

        <AddDealModal 
          isOpen={isAddDealOpen} 
          onClose={() => setIsAddDealOpen(false)} 
          onSuccess={refreshData}
        />
        
        <AddChannelModal 
          isOpen={isAddChannelOpen} 
          onClose={() => setIsAddChannelOpen(false)} 
          onSuccess={refreshData}
        />
      </main>
    </div>
  );
}
