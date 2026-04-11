import { BarChart3, LayoutDashboard, Calendar, DollarSign, PieChart, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { label: 'Active Deals', value: '12', icon: Briefcase, color: 'text-blue-500' },
    { label: 'Pending Payouts', value: '$4,250', icon: DollarSign, color: 'text-green-500' },
    { label: 'Total Earnings', value: '$52,100', icon: BarChart3, color: 'text-purple-500' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Overview</h1>
        <p className="text-zinc-400">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Current Month</span>
            </div>
            <div className="text-3xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-zinc-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl min-h-[300px]">
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-zinc-800/50 rounded-xl">
                <div className="h-2 w-2 rounded-full bg-indigo-500" />
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">New deal signed with Brand X</p>
                  <p className="text-zinc-500 text-xs">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-center">
            <PieChart className="h-12 w-12 text-indigo-500 mb-4 opacity-50" />
            <h3 className="text-lg font-bold text-white mb-2">Platform Distribution</h3>
            <p className="text-zinc-500 text-sm max-w-[200px]">Connect your channels to see platform analytics.</p>
        </div>
      </div>
    </div>
  );
}
