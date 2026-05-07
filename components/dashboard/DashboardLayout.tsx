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
  Settings,
  Bell,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { signOut } from '@/lib/supabase/actions';
import AddDealModal from './AddDealModal';
import AddChannelModal from './AddChannelModal';
import { useChannel } from '@/lib/context/ChannelContext';

const NAV_ITEMS = [
  { name: 'Board', href: '/dashboard/board', icon: LayoutDashboard },
  { name: 'All Deals', href: '/dashboard/deals', icon: List },
  { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
  { name: 'Earnings', href: '/dashboard/earnings', icon: TrendingUp },
  { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isChannelOpen, setIsChannelOpen] = useState(false);
  const [isAddDealOpen, setIsAddDealOpen] = useState(false);
  const [isAddChannelOpen, setIsAddChannelOpen] = useState(false);

  const { channels, selectedChannel, setSelectedChannel, refreshChannels } = useChannel();

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  useEffect(() => {
    if (!selectedChannel && channels.length > 0) {
      setSelectedChannel(channels[0]);
    }
  }, [channels, selectedChannel, setSelectedChannel]);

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
              </button>

              <AnimatePresence>
                {isChannelOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsChannelOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-60 bg-white border border-[#E8DDD0] rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-2 space-y-1">
                        {channels.map((ch) => (
                          <button
                            key={ch.id}
                            onClick={() => {
                              setSelectedChannel(ch);
                              setIsChannelOpen(false);
                            }}
                            className={cn(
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
                          Add new channel
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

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
              </div>
            </div>
          </div>
        </header>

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
          onSuccess={refreshChannels}
        />
      </main>
    </div>
  );
}
