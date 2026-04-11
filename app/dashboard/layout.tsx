import { BarChart3, LayoutDashboard, Calendar, DollarSign, PieChart, Briefcase, Settings } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { label: 'Overview', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'Deals Board', icon: Briefcase, href: '/dashboard/board' },
    { label: 'Active Deals', icon: DollarSign, href: '/dashboard/deals' },
    { label: 'Calendar', icon: Calendar, href: '/dashboard/calendar' },
    { label: 'Earnings', icon: PieChart, href: '/dashboard/earnings' },
    { label: 'Reports', icon: BarChart3, href: '/dashboard/reports' },
  ];

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 bg-zinc-900/50 backdrop-blur-xl">
        <div className="p-6">
          <Link href="/" className="text-xl font-bold text-white">
            Influencer<span className="text-indigo-500">IQ</span>
          </Link>
        </div>
        
        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition-all"
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-4">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition-all">
            <Settings className="h-5 w-5" />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-black">
        {children}
      </main>
    </div>
  );
}
