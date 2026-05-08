'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
<<<<<<< HEAD
import { 
  LayoutDashboard, 
  List, 
  Calendar, 
  TrendingUp, 
  BarChart3, 
  Plus, 
  LogOut, 
=======
import {
  LayoutDashboard,
  List,
  Calendar,
  TrendingUp,
  BarChart3,
  Plus,
  LogOut,
>>>>>>> master
  ChevronDown,
  Play,
  Camera,
  Bird,
<<<<<<< HEAD
  Settings
=======
  Settings,
  Bell,
>>>>>>> master
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { signOut } from '@/lib/supabase/actions';
<<<<<<< HEAD
import { ThemeToggle } from '../theme-toggle';
=======
>>>>>>> master
import AddDealModal from './AddDealModal';
import AddChannelModal from './AddChannelModal';
import { useChannel } from '@/lib/context/ChannelContext';

<<<<<<< HEAD
const navItems = [
  {
    label: 'Dashboard',
    items: [
      { name: 'Board', href: '/dashboard/board', icon: LayoutDashboard },
      { name: 'All Deals', href: '/dashboard/deals', icon: List },
    ],
  },
  {
    label: 'Manage',
    items: [
      { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
      { name: 'Earnings', href: '/dashboard/earnings', icon: TrendingUp },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
    ],
  },
  {
      label: 'System',
      items: [
          { name: 'Settings', href: '/dashboard/settings', icon: Settings }
      ]
  }
=======
const NAV_ITEMS = [
  { name: 'Board', href: '/dashboard/board', icon: LayoutDashboard },
  { name: 'All Deals', href: '/dashboard/deals', icon: List },
  { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
  { name: 'Earnings', href: '/dashboard/earnings', icon: TrendingUp },
  { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
>>>>>>> master
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isChannelOpen, setIsChannelOpen] = useState(false);
  const [isAddDealOpen, setIsAddDealOpen] = useState(false);
  const [isAddChannelOpen, setIsAddChannelOpen] = useState(false);
<<<<<<< HEAD
  
=======

>>>>>>> master
  const { channels, selectedChannel, setSelectedChannel, refreshChannels } = useChannel();

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  useEffect(() => {
<<<<<<< HEAD
    // If no channel is selected but channels are available, select the first one
=======
>>>>>>> master
    if (!selectedChannel && channels.length > 0) {
      setSelectedChannel(channels[0]);
    }
  }, [channels, selectedChannel, setSelectedChannel]);

<<<<<<< HEAD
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
=======
  const currentPage = NAV_ITEMS.find(n => n.href === pathname)?.name ?? 'Dashboard';

  return (
    <div className="flex min-h-screen bg-[#F5F0EB] text-[#1A1A2E]">
      {/* ─── DARK SIDEBAR ─────────────────────────────── */}
      <aside className="w-[72px] fixed h-screen bg-[#1A1A2E] flex flex-col items-center z-40 py-5 shadow-[4px_0_24px_rgba(26,26,46,0.15)]">
        {/* Logo */}
        <Link href="/" className="mb-10 flex flex-col items-center gap-1 group">
          <div className="w-10 h-10 rounded-xl bg-[#F5C842] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-150">
            <span className="text-[#1A1A2E] text-sm font-black">IQ</span>
          </div>
        </Link>

        {/* Nav icons */}
        <nav className="flex-1 flex flex-col items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.name}
                className={cn(
                  'relative w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-150 group sidebar-icon-hover',
                  isActive
                    ? 'bg-[#F5C842] text-[#1A1A2E] shadow-[0_4px_16px_rgba(245,200,66,0.4)]'
                    : 'text-white/40 hover:text-[#F5C842] hover:bg-white/8'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-[#F5C842]"
                    style={{ zIndex: -1 }}
                  />
                )}
                <item.icon className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} />
                {/* Tooltip */}
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-xs font-semibold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-xl z-50">
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          title="Sign Out"
          className="w-11 h-11 flex items-center justify-center rounded-xl text-white/30 hover:text-[#E85D5D] hover:bg-[#E85D5D]/10 transition-all duration-150 group sidebar-icon-hover"
        >
          <LogOut style={{ width: 18, height: 18 }} />
          <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-xs font-semibold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-xl z-50">
            Sign Out
          </div>
        </button>
      </aside>

      {/* ─── MAIN CONTENT ─────────────────────────────── */}
      <main className="flex-1 ml-[72px] flex flex-col">
        {/* TOP BAR */}
        <header className="h-[66px] sticky top-0 bg-[#F5F0EB]/80 backdrop-blur-xl border-b border-[#E8DDD0] flex items-center justify-between px-8 z-30 shadow-sm">
          {/* Left: Page title + channel switcher */}
          <div className="flex items-center gap-6">
            <div>
              <p className="text-xs text-[#1A1A2E]/40 font-semibold uppercase tracking-widest">InfluencerIQ</p>
              <h2 className="text-base font-black text-[#1A1A2E] leading-tight">{currentPage}</h2>
            </div>

            {/* Channel Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsChannelOpen(!isChannelOpen)}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-[#E8DDD0] shadow-sm hover:border-[#F5C842] hover:shadow-md transition-all duration-150 group"
              >
                {selectedChannel ? (
                  <>
                    <div
                      className="w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-black text-white"
                      style={{ backgroundColor: selectedChannel.color || '#F5C842' }}
                    >
                      {selectedChannel.name.charAt(0)}
                    </div>
                    <span className="text-sm font-semibold text-[#1A1A2E] group-hover:text-[#1A1A2E]">
                      {selectedChannel.name}
                    </span>
                  </>
                ) : (
                  <span className="text-sm text-[#1A1A2E]/40">Select Channel</span>
                )}
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 text-[#1A1A2E]/40 transition-transform duration-300',
                    isChannelOpen && 'rotate-180'
                  )}
                />
>>>>>>> master
              </button>

              <AnimatePresence>
                {isChannelOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsChannelOpen(false)} />
                    <motion.div
<<<<<<< HEAD
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      className="absolute top-full left-0 mt-3 w-64 bg-card/60 backdrop-blur-2xl border border-white/20 dark:border-white/5 rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.4)] z-50 overflow-hidden"
                    >
                      <div className="p-3 space-y-1.5">
=======
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-60 bg-white border border-[#E8DDD0] rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-2 space-y-1">
>>>>>>> master
                        {channels.map((ch) => (
                          <button
                            key={ch.id}
                            onClick={() => {
                              setSelectedChannel(ch);
                              setIsChannelOpen(false);
                            }}
                            className={cn(
<<<<<<< HEAD
                                "w-full flex items-center gap-3.5 p-3 rounded-2xl transition-all text-left group",
                                selectedChannel?.id === ch.id ? "bg-primary/10 border border-primary/20" : "hover:bg-white/10 dark:hover:bg-white/5"
                            )}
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
=======
                              'w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-100',
                              selectedChannel?.id === ch.id
                                ? 'bg-[#F5C842]/15 border border-[#F5C842]/40'
                                : 'hover:bg-[#F5F0EB]'
                            )}
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white text-sm"
                              style={{ backgroundColor: ch.color }}
                            >
                              {ch.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-[#1A1A2E]">{ch.name}</p>
                              <p className="text-xs text-[#1A1A2E]/40 uppercase font-semibold">{ch.platform}</p>
                            </div>
                            {ch.platform === 'youtube' && <Play className="ml-auto h-3 w-3 text-red-500 fill-red-500/30" />}
                            {ch.platform === 'instagram' && <Camera className="ml-auto h-3 w-3 text-purple-500" />}
                            {ch.platform === 'twitter' && <Bird className="ml-auto h-3 w-3 text-blue-400" />}
                          </button>
                        ))}
                        <button
                          onClick={() => {
                            setIsChannelOpen(false);
                            setIsAddChannelOpen(true);
                          }}
                          className="w-full flex items-center gap-3 p-3 rounded-xl border border-dashed border-[#F5C842]/50 text-[#C49A0A] hover:bg-[#F5C842]/5 transition-all text-xs font-bold uppercase tracking-wider mt-1"
                        >
                          <Plus className="h-3.5 w-3.5" />
>>>>>>> master
                          Add new channel
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

<<<<<<< HEAD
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
=======
          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-[#E8DDD0] text-[#1A1A2E]/50 hover:text-[#F5C842] hover:border-[#F5C842] transition-all duration-150 shadow-sm">
              <Bell style={{ width: 16, height: 16 }} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E85D5D] rounded-full border-2 border-[#F5F0EB]" />
            </button>

            {/* Add deal */}
            <button
              onClick={() => setIsAddDealOpen(true)}
              className="group relative overflow-hidden flex items-center gap-2 px-5 py-2.5 bg-[#1A1A2E] text-white text-sm font-bold rounded-xl shadow-[0_4px_16px_rgba(26,26,46,0.25)] hover:scale-[1.03] active:scale-95 transition-all duration-150"
            >
              <div className="absolute inset-0 bg-[#F5C842]/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
              <Plus style={{ width: 15, height: 15 }} />
              Add Deal
            </button>

            {/* User avatar */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-[#E8DDD0]">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-[#1A1A2E]">Creator</p>
                <p className="text-[10px] text-[#1A1A2E]/40 font-medium">Pro Plan</p>
              </div>
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-[#1A1A2E] flex items-center justify-center text-[#F5C842] text-xs font-black shadow-md">
                  CR
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[#F5F0EB] rounded-full" />
>>>>>>> master
              </div>
            </div>
          </div>
        </header>

<<<<<<< HEAD
        <div className="p-8">
          {children}
        </div>

        <AddDealModal 
          isOpen={isAddDealOpen} 
          onClose={() => setIsAddDealOpen(false)} 
          onSuccess={refreshChannels}
        />
        
        <AddChannelModal 
          isOpen={isAddChannelOpen} 
          onClose={() => setIsAddChannelOpen(false)} 
=======
        {/* PAGE CONTENT */}
        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>

        <AddDealModal
          isOpen={isAddDealOpen}
          onClose={() => setIsAddDealOpen(false)}
          onSuccess={refreshChannels}
        />
        <AddChannelModal
          isOpen={isAddChannelOpen}
          onClose={() => setIsAddChannelOpen(false)}
>>>>>>> master
          onSuccess={refreshChannels}
        />
      </main>
    </div>
  );
}
