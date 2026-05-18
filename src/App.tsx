import React, { FC, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import Customers from './pages/Customers';
import Sales from './pages/Sales';
import Inventory from './pages/Inventory';
import Login from './pages/Login';
import Purchases from './pages/Purchases';
import Expenses from './pages/Expenses';
import Returns from './pages/Returns';
import Reports from './pages/Reports';
import SettingsPage from './pages/Settings';
import { 
  Users, History, Package, ShoppingBag, 
  DollarSign, RotateCcw, BarChart3, Settings,
  ShieldCheck, LayoutGrid
} from 'lucide-react';
import { motion } from 'motion/react';

const ProtectedRoute = ({ children, roles }: { children: ReactNode, roles?: ('admin' | 'staff')[] }) => {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const Menu: FC = () => {
  const navigate = useNavigate();
  const { user } = useApp();

  const menuItems = [
    { label: 'Customers', path: '/customers', icon: <Users size={24} />, color: 'text-blue-600 bg-blue-50', roles: ['admin', 'staff'] },
    { label: 'Sales History', path: '/sales', icon: <History size={24} />, color: 'text-emerald-600 bg-emerald-50', roles: ['admin', 'staff'] },
    { label: 'Inventory', path: '/inventory', icon: <Package size={24} />, color: 'text-orange-600 bg-orange-50', roles: ['admin', 'staff'] },
    { label: 'Purchases', path: '/purchases', icon: <ShoppingBag size={24} />, color: 'text-purple-600 bg-purple-50', roles: ['admin'] },
    { label: 'Expenses', path: '/expenses', icon: <DollarSign size={24} />, color: 'text-red-500 bg-red-50', roles: ['admin'] },
    { label: 'Returns', path: '/returns', icon: <RotateCcw size={24} />, color: 'text-amber-600 bg-amber-50', roles: ['admin'] },
    { label: 'Reports', path: '/reports', icon: <BarChart3 size={24} />, color: 'text-indigo-600 bg-indigo-50', roles: ['admin'] },
    { label: 'Settings', path: '/settings', icon: <Settings size={24} />, color: 'text-slate-600 bg-slate-50', roles: ['admin'] },
  ];

  const filteredItems = menuItems.filter(item => !item.roles || (user && item.roles.includes(user.role)));

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-6">
      <div className="px-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Business Console</h2>
        <p className="text-sm text-slate-500 font-medium">Administration & Control Center</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {filteredItems.map(item => (
          <button 
            key={item.label}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-[40px] border-2 border-slate-50 shadow-sm active:scale-95 transition-all text-center group hover:border-red-100"
          >
            <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center mb-4 shadow-sm ${item.color} group-hover:scale-110 transition-transform`}>
              {item.icon}
            </div>
            <span className="font-black text-slate-800 text-xs uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-8 bg-slate-900 rounded-[40px] text-white overflow-hidden relative group">
          <ShieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 group-hover:scale-110 transition-transform" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 mb-6">Cloud Infrastructure</p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-black tracking-tight">Active Sync</span>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-[10px] font-black uppercase">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Online
            </div>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '92%' }}
              className="h-full bg-emerald-400" 
            />
          </div>
          <p className="text-[10px] mt-4 opacity-50 font-bold">Encrypted Database: pospro_db_0x42f</p>
        </div>

        <div className="p-8 bg-white rounded-[40px] border-2 border-slate-50 shadow-sm flex flex-col justify-center items-center text-center gap-4">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
            <LayoutGrid size={32} />
          </div>
          <div>
            <h4 className="font-black text-slate-900">Dashboard View</h4>
            <p className="text-xs text-slate-400 font-medium">Customize your management widgets</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="pos" element={<POS />} />
            <Route path="sales" element={<Sales />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="customers" element={<Customers />} />
            <Route 
              path="purchases" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <Purchases />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="expenses" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <Expenses />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="returns" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <Returns />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="reports" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <Reports />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="settings" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <SettingsPage />
                </ProtectedRoute>
              } 
            />
            <Route path="menu" element={<Menu />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
