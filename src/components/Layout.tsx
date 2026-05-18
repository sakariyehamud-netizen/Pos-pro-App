import React, { ReactNode, ReactElement, cloneElement, useState } from 'react';
import { LayoutDashboard, ShoppingCart, History, Package, Menu as MenuIcon, Bell, Printer, QrCode, User, LogOut, Settings, Shield, X, Check, Bluetooth } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useApp } from '../AppContext';

export default function Layout() {
  const { cart, user, logout } = useApp();
  const navigate = useNavigate();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showPrinterSettings, setShowPrinterSettings] = useState(false);
  const [isPrinterConnected, setIsPrinterConnected] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Low Stock Alert', message: 'iPhone 15 Case is below threshold', time: '2m ago' },
    { id: 2, title: 'System Update', message: 'Version 2.4 is now available', time: '1h ago' },
  ]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0 shadow-sm z-[60]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-100">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <span className="font-black text-slate-900 text-xl tracking-tighter">POS<span className="text-red-600">PRO</span></span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Printer Status */}
          <button 
            onClick={() => setShowPrinterSettings(true)}
            className={cn(
              "p-2 rounded-xl transition-all relative group",
              isPrinterConnected ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-400"
            )}
          >
            <Printer className="w-5 h-5" />
            <div className={cn(
              "absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white",
              isPrinterConnected ? "bg-emerald-500" : "bg-slate-300"
            )} />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 bg-slate-50 rounded-xl text-slate-500 relative hover:bg-slate-100 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full border-2 border-slate-50"></span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-[70]" onClick={() => setShowNotifications(false)} />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-72 bg-white border border-slate-200 rounded-[32px] shadow-2xl z-[80] overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                      <h4 className="font-black text-[10px] text-slate-400 uppercase tracking-widest">Notifications</h4>
                      <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-bold">{notifications.length} NEW</span>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className="p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 cursor-pointer group">
                          <p className="text-[9px] font-black text-slate-400 mb-1 flex items-center justify-between">
                            {n.time}
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full scale-0 group-hover:scale-100 transition-transform" />
                          </p>
                          <p className="text-sm font-bold text-slate-800">{n.title}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{n.message}</p>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setNotifications([])}
                      className="w-full py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 transition-colors"
                    >
                      Clear all notifications
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile */}
          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors border border-slate-200 overflow-hidden"
            >
              <User className="w-6 h-6" />
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-[70]" onClick={() => setShowUserMenu(false)} />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-64 bg-white border border-slate-200 rounded-[32px] shadow-2xl z-[80] overflow-hidden p-2"
                  >
                    <div className="p-4 border-b border-slate-50">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Account</p>
                      <p className="font-bold text-slate-900">{user?.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium tracking-tight overflow-hidden text-ellipsis">{user?.email}</p>
                    </div>
                    
                    <div className="p-2 space-y-1">
                      {user?.role === 'admin' && (
                        <>
                          <button 
                            onClick={() => {
                              navigate('/settings');
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 rounded-2xl transition-colors text-sm font-bold text-slate-700 text-left"
                          >
                            <Settings size={18} className="text-slate-400" />
                            Settings
                          </button>
                          <button 
                            onClick={() => {
                              navigate('/settings');
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 rounded-2xl transition-colors text-sm font-bold text-slate-700 text-left"
                          >
                            <Shield size={18} className="text-slate-400" />
                            Business Info
                          </button>
                        </>
                      )}
                      <div className={cn("h-px bg-slate-50 mx-2 my-1", user?.role !== 'admin' && "hidden")} />
                      <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 p-3 hover:bg-red-50 rounded-2xl transition-colors text-sm font-bold text-red-600 text-left"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 touch-pan-y">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-md border-t border-slate-200 flex items-center justify-around px-6 z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] sm:max-w-md sm:mx-auto sm:rounded-t-[32px] sm:left-1/2 sm:-translate-x-1/2">
        <NavButton to="/" icon={<LayoutDashboard />} label="Home" />
        <NavButton to="/pos" icon={<ShoppingCart />} label="POS" badge={cartCount > 0 ? cartCount : undefined} />
        <NavButton to="/sales" icon={<History />} label="Sales" />
        <NavButton to="/inventory" icon={<Package />} label="Stock" />
        <NavButton to="/menu" icon={<MenuIcon />} label="More" />
      </nav>

      {/* Printer Modal */}
      <PrinterSettingsModal 
        isOpen={showPrinterSettings} 
        onClose={() => setShowPrinterSettings(false)} 
        isConnected={isPrinterConnected}
        onToggle={() => setIsPrinterConnected(!isPrinterConnected)}
      />
    </div>
  );
}

function PrinterSettingsModal({ isOpen, onClose, isConnected, onToggle }: any) {
  const [isScanning, setIsScanning] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            exit={{ scale: 0.9, opacity: 0 }} 
            className="relative w-full max-w-sm bg-white rounded-[40px] p-6 shadow-2xl overflow-hidden"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Printer className="w-6 h-6 text-red-600" />
                Printer Setup
              </h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full"><X size={20} /></button>
            </div>

            <div className="space-y-4">
              <div className={cn(
                "p-6 rounded-[32px] border-2 transition-all flex flex-col items-center text-center gap-2",
                isConnected ? "bg-emerald-50 border-emerald-100 text-emerald-700" : "bg-slate-50 border-slate-100 text-slate-400"
              )}>
                <div className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center mb-2 shadow-inner transition-colors",
                  isConnected ? "bg-emerald-100" : "bg-slate-200"
                )}>
                  <Bluetooth className={cn("w-8 h-8", isConnected ? "text-emerald-600" : "text-slate-400")} />
                </div>
                <p className="text-sm font-black uppercase tracking-widest">{isConnected ? "Connected" : "Disconnected"}</p>
                <p className="text-[10px] font-medium opacity-70 leading-relaxed max-w-[200px]">
                  {isConnected ? "RPP02N Thermal Printer is active and ready." : "Connect a thermal printer via Bluetooth to print receipts."}
                </p>
              </div>

              {!isConnected ? (
                <div className="space-y-3">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Available Devices</p>
                  <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <Printer className="w-5 h-5 text-slate-400" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-700">RPP02N</p>
                        <p className="text-[10px] text-slate-400 font-medium">Ready to pair</p>
                      </div>
                    </div>
                    <button 
                      onClick={onToggle}
                      className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black rounded-lg uppercase tracking-wider shadow-lg active:scale-95 transition-all"
                    >
                      Pair
                    </button>
                  </div>
                  <button 
                    onClick={startScan}
                    disabled={isScanning}
                    className="w-full py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                  >
                    {isScanning ? (
                      <>
                        <div className="w-3 h-3 border-2 border-slate-300 border-t-slate-900 rounded-full animate-spin" />
                        Scanning...
                      </>
                    ) : "Search for devices"}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  <button className="w-full py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold text-sm active:bg-slate-200 transition-colors">Print Self-Test</button>
                  <button onClick={onToggle} className="w-full py-4 text-red-600 font-bold text-sm hover:bg-red-50 rounded-2xl transition-colors">Disconnect Device</button>
                </div>
              )}
            </div>
            
            <button 
              onClick={onClose}
              className="w-full mt-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold text-slate-400 uppercase tracking-widest text-[10px]"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ to, icon, label, badge }: { to: string, icon: ReactElement, label: string, badge?: number }) {
  return (
    <NavLink to={to} className={({ isActive }) => cn(
      "flex flex-col items-center justify-center gap-0.5 min-w-[64px] transition-colors relative",
      isActive ? "text-red-600" : "text-slate-400"
    )}>
      {({ isActive }) => (
        <>
          <div className="relative">
            {cloneElement(icon, { className: "w-6 h-6" } as any)}
            {badge !== undefined && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white min-w-[18px] text-center">
                {badge}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">{label}</span>
          {isActive && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -bottom-1 w-1 h-1 bg-red-600 rounded-full"
            />
          )}
        </>
      )}
    </NavLink>
  );
}
