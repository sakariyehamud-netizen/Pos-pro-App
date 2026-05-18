import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Users, 
  Package, DollarSign, Calendar, 
  ChevronDown, ArrowUpRight, ArrowDownRight,
  Filter, Download, LayoutGrid
} from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';

export default function Reports() {
  const { transactions, purchases, expenses } = useApp();
  const [timeRange, setTimeRange] = useState('7d');

  // Simple aggregation for charts
  const salesData = useMemo(() => {
    return [
      { name: 'Mon', sales: 4000, expenses: 2400 },
      { name: 'Tue', sales: 3000, expenses: 1398 },
      { name: 'Wed', sales: 2000, expenses: 9800 },
      { name: 'Thu', sales: 2780, expenses: 3908 },
      { name: 'Fri', sales: 1890, expenses: 4800 },
      { name: 'Sat', sales: 2390, expenses: 3800 },
      { name: 'Sun', sales: 3490, expenses: 4300 },
    ];
  }, []);

  const categoryData = [
    { name: 'Accessories', value: 400 },
    { name: 'Audio', value: 300 },
    { name: 'Cables', value: 300 },
    { name: 'Power', value: 200 },
  ];

  const COLORS = ['#dc2626', '#0f172a', '#64748b', '#94a3b8'];

  const totalSales = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netIncome = totalSales - totalExpenses;

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Analytics</h1>
          <p className="text-sm font-medium text-slate-500">Global business metrics and reporting</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all">
            <Download size={16} /> Export
          </button>
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black transition-all">
              Last 7 Days <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportStatCard 
          title="Net Revenue" 
          value={`$${totalSales.toLocaleString()}`} 
          trend={12.5} 
          icon={<TrendingUp size={20} />}
          color="bg-red-600"
        />
        <ReportStatCard 
          title="Total Expenses" 
          value={`$${totalExpenses.toLocaleString()}`} 
          trend={-4.2} 
          icon={<TrendingDown size={20} />}
          color="bg-slate-900"
        />
        <ReportStatCard 
          title="Profit Margin" 
          value={`${((netIncome/totalSales)*100 || 0).toFixed(1)}%`} 
          trend={8.1} 
          icon={<DollarSign size={20} />}
          color="bg-emerald-500"
        />
        <ReportStatCard 
          title="New Customers" 
          value="452" 
          trend={1.2} 
          icon={<Users size={20} />}
          color="bg-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[40px] border-2 border-slate-50 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-800">Revenue Flow</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Comparison of income vs expenses</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-600" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Income</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Expense</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#dc2626" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#e2e8f0" 
                  strokeWidth={4} 
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie */}
        <div className="bg-white p-6 rounded-[40px] border-2 border-slate-50 shadow-sm space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-black text-slate-800">Top Categories</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenue by department</p>
          </div>
          
          <div className="h-[240px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase">Sales</p>
              <p className="text-xl font-black text-slate-900">84%</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-[10px] font-black text-slate-600 uppercase">{cat.name}</span>
                </div>
                <p className="text-xs font-bold text-slate-400">{cat.value} Orders</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
        {/* Transaction History Mini */}
        <div className="bg-white p-6 rounded-[40px] border-2 border-slate-50 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-800">Recent Activity</h3>
            <button className="text-xs font-black text-red-600 uppercase tracking-widest">View History</button>
          </div>
          <div className="space-y-4">
            {transactions.slice(0, 4).map((t, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-red-600">
                    <TrendingUp size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800">{t.customerName}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.invoice_no}</p>
                  </div>
                </div>
                <p className="text-sm font-black text-slate-900">+${t.total.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Line Chart */}
        <div className="bg-white p-6 rounded-[40px] border-2 border-slate-50 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-black text-slate-800">Performance Overtime</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction volume growth</p>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                />
                <Bar 
                  dataKey="sales" 
                  fill="#0f172a" 
                  radius={[10, 10, 0, 0]} 
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportStatCard({ title, value, trend, icon, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-[40px] border-2 border-slate-50 shadow-sm relative overflow-hidden group"
    >
      <div className={cn("inline-flex p-3 rounded-2xl text-white mb-4 shadow-lg", color)}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
      <div className="absolute top-4 right-6 text-right">
        <div className={cn(
          "flex items-center gap-0.5 text-xs font-black",
          trend > 0 ? "text-emerald-500" : "text-red-500"
        )}>
          {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(trend)}%
        </div>
        <p className="text-[8px] font-bold text-slate-300 uppercase tracking-widest mt-1">vs Average</p>
      </div>
      
      {/* Decorative pulse */}
      <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-slate-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
