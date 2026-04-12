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
import { ThemeToggle } from '../theme-toggle';
import AddDealModal from './AddDealModal';
import AddChannelModal from './AddChannelModal';

interface Channel {
  id: string;
  name: string;
  platform: string;
  color: string;
}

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
    <div className="flex min-h-screen bg-transparent text-foreground transition-colors duration-500">
      {/* SIDEBAR */}
      <aside className="w-[240px] fixed h-screen bg-sidebar/60 backdrop-blur-xl border-r border-border flex flex-col z-40 transition-all duration-500">
        <div className="h-[64px] flex items-center px-8">
           <Link href="/" className="text-2xl font-serif font-black tracking-tighter hover:opacity-80 transition-opacity">
            Influencer<span className="text-primary italic">IQ</span>
          </Link>
        </div>

        <nav className="flex-1 p-6 space-y-10 mt-4 overflow-y-auto custom-scrollbar">
          {navItems.map((section) => (
            <div key={section.label}>
              <div className="text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground/60 px-3 mb-4">
                {section.label}
              </div>
              <div className="space-y-1.5 focus-within:ring-0">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-300 group relative",
                        isActive 
                          ? "bg-primary/10 text-primary font-bold shadow-[0_0_20px_rgba(197,160,89,0.1)]" 
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      )}
                    >
                      {isActive && <motion.div layoutId="nav-active" className="absolute left-0 w-1 h-4 bg-primary rounded-r-full" />}
                      <item.icon className={cn("h-4 w-4 transition-transform group-hover:scale-110", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-6 border-t border-border/30">
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-3 px-4 py-3 w-full text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-red-500 hover:bg-red-500/5 rounded-xl transition-all duration-300"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-[240px]">
        {/* TOPBAR */}
        <header className="h-[64px] sticky top-0 bg-background/60 backdrop-blur-xl border-b border-border flex items-center justify-between px-10 z-30 transition-all duration-500">
          <div className="flex items-center gap-4">
            {/* Channel Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsChannelOpen(!isChannelOpen)}
                className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-muted/40 backdrop-blur-md hover:bg-muted/60 border border-border/50 transition-all duration-300 shadow-sm active:scale-95 group"
              >
                {selectedChannel ? (
                  <>
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-transform group-hover:scale-110" style={{ backgroundColor: selectedChannel.color || '#D4AF37' }}>
                      {selectedChannel.name.charAt(0)}
                    </div>
                    <span className="text-sm font-black tracking-tight group-hover:text-primary transition-colors">{selectedChannel.name}</span>
                  </>
                ) : (
                  <span className="text-sm text-muted-foreground">Select Channel</span>
                )}
                <ChevronDown className={cn("h-3.5 w-3.5 text-muted-foreground/60 transition-transform duration-500", isChannelOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isChannelOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsChannelOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      className="absolute top-full left-0 mt-3 w-64 bg-card/60 backdrop-blur-2xl border border-white/20 dark:border-white/5 rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.4)] z-50 overflow-hidden"
                    >
                      <div className="p-3 space-y-1.5">
                        {channels.map((ch) => (
                          <button
                            key={ch.id}
                            onClick={() => {
                              setSelectedChannel(ch);
                              setIsChannelOpen(false);
                            }}
                            className="w-full flex items-center gap-3.5 p-3 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-all text-left group"
                          >
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black shadow-lg group-hover:rotate-6 transition-all" style={{ backgroundColor: ch.color }}>
                              {ch.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-black truncate">{ch.name}</p>
                              <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-black">{ch.platform}</p>
                            </div>
                            {ch.platform === 'youtube' && <Play className="h-3.5 w-3.5 text-red-500 fill-red-500/20" />}
                            {ch.platform === 'instagram' && <Camera className="h-3.5 w-3.5 text-purple-500" />}
                            {ch.platform === 'twitter' && <Bird className="h-3.5 w-3.5 text-blue-400" />}
                          </button>
                        ))}
                        <button 
                           onClick={() => {
                             setIsChannelOpen(false);
                             setIsAddChannelOpen(true);
                           }}
                           className="w-full flex items-center gap-3 p-3 rounded-2xl text-primary hover:bg-primary/10 transition-all text-left text-[10px] font-black uppercase tracking-widest border border-dashed border-primary/30 mt-2"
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

          <div className="flex items-center gap-6">
            <ThemeToggle />

            <button 
              onClick={() => setIsAddDealOpen(true)}
              className="relative group bg-primary text-primary-foreground text-[11px] font-black px-6 py-3 rounded-2xl flex items-center gap-2.5 transition-all transform hover:scale-[1.05] active:scale-95 shadow-[0_8px_32px_-8px_rgba(197,160,89,0.5)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
              <Plus className="h-4 w-4" />
              <span className="tracking-[0.15em]">ADD DEAL</span>
            </button>
            
            <div className="h-8 w-px bg-border/40 mx-1" />

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-black text-foreground group-hover:text-primary transition-colors tracking-tight">Agentic User</p>
                <p className="text-[9px] text-muted-foreground/60 uppercase tracking-widest font-bold">Creator Executive</p>
              </div>
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-primary/60 p-[1.5px] shadow-lg group-hover:rotate-6 transition-transform">
                   <div className="w-full h-full rounded-[14px] bg-sidebar flex items-center justify-center text-xs font-black text-primary">
                     AU
                   </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-background rounded-full" />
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
