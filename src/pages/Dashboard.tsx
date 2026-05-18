import React, { useEffect, useState, ReactNode, ReactElement, cloneElement } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, TrendingDown, Users, Package, 
  ArrowUpRight, ArrowDownRight, DollarSign, ShoppingBag, 
  ChevronRight, AlertCircle
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { DashboardStats } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { useApp } from '../AppContext';

const chartData = [
  { name: 'Jan', sales: 400, costs: 240 },
  { name: 'Feb', sales: 300, costs: 139 },
  { name: 'Mar', sales: 900, costs: 480 },
  { name: 'Apr', sales: 1400, costs: 800 },
  { name: 'May', sales: 1200, costs: 700 },
  { name: 'Jun', sales: 1500, costs: 900 },
];

const COLORS = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6'];

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const { user } = useApp();
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetch('/api/dashboard/summary')
      .then(res => res.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  if (!stats) return <div className="p-8 text-center text-slate-500">Loading Dashboard...</div>;

  return (
    <div className="p-4 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard title="Total Sales" value={formatCurrency(stats.totalSales)} icon={<DollarSign />} color="bg-emerald-500" trend={12} />
        {isAdmin && <StatCard title="Total Income" value={formatCurrency(stats.totalIncome)} icon={<TrendingUp />} color="bg-blue-500" trend={8} />}
        <StatCard title="Customers" value={stats.customersCount.toString()} icon={<Users />} color="bg-orange-500" trend={5} />
        {isAdmin && <StatCard title="Expenses" value={formatCurrency(stats.totalExpense)} icon={<TrendingDown />} color="bg-red-500" trend={-2} />}
      </div>

      {/* Analytics Chart */}
      {isAdmin && (
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800">Sales Analytics</h2>
            <span className="text-xs text-slate-500">Last 6 Months</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: '#ef4444' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="costs" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Low Stock Alert */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <h2 className="font-bold text-slate-800">Low Stock Alerts</h2>
          </div>
          <button className="text-xs text-red-600 font-semibold flex items-center">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {stats.lowStockItems.length > 0 ? stats.lowStockItems.map(item => (
            <div key={item.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800 text-sm">{item.name}</p>
                <p className="text-xs text-slate-500">SKU: {item.sku}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                  Qty: {item.stock_qty}
                </p>
                <p className="text-[10px] text-slate-400">Min: {item.alert_qty}</p>
              </div>
            </div>
          )) : (
            <div className="p-8 text-center text-slate-400 text-sm">No items at low stock.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, trend }: { title: string, value: string, icon: ReactElement, color: string, trend: number }) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2"
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", color)}>
        {cloneElement(icon, { className: "w-5 h-5" } as any)}
      </div>
      <div>
        <p className="text-xs text-slate-500 font-medium">{title}</p>
        <p className="text-lg font-bold text-slate-900 tracking-tight">{value}</p>
      </div>
      <div className={cn("flex items-center text-[10px] font-bold", trend >= 0 ? "text-emerald-600" : "text-red-600")}>
        {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        <span>{Math.abs(trend)}%</span>
      </div>
    </motion.div>
  );
}
