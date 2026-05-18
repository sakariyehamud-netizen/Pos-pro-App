import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { 
  Building2, 
  User, 
  Bell, 
  Shield, 
  Database, 
  ChevronRight,
  Save,
  Mail,
  Phone,
  MapPin,
  Globe,
  Plus,
  Trash2,
  ShieldAlert,
  Key,
  Edit,
  Lock,
  Download,
  Upload,
  Activity,
  HardDrive
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'staff' | 'notifications' | 'security' | 'data'>('profile');
  const [activeShopInfo, setActiveShopInfo] = useState({
    name: user?.businessName || 'Golden Style Store',
    email: 'contact@goldenstyle.com',
    phone: '+1 234 567 890',
    address: '123 Business St, Silicon Valley, CA',
    website: 'www.goldenstyle.com'
  });

  const [notifications, setNotifications] = useState({
    lowStock: true,
    dailyReport: true,
    newSales: false,
    customerBirthdays: true
  });

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-8 max-w-4xl mx-auto">
      <div className="px-2">
        <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Settings</h1>
        <p className="text-sm font-medium text-slate-500">Configure your business and application preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-2">
          <SettingsNavButton 
            icon={<Building2 size={18} />} 
            label="Business Profile" 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
          />
          <SettingsNavButton 
            icon={<User size={18} />} 
            label="Staff & Permissions" 
            active={activeTab === 'staff'} 
            onClick={() => setActiveTab('staff')}
          />
          <SettingsNavButton 
            icon={<Bell size={18} />} 
            label="Notifications" 
            active={activeTab === 'notifications'} 
            onClick={() => setActiveTab('notifications')}
          />
          <SettingsNavButton 
            icon={<Shield size={18} />} 
            label="Security" 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')}
          />
          <SettingsNavButton 
            icon={<Database size={18} />} 
            label="Data & Backup" 
            active={activeTab === 'data'} 
            onClick={() => setActiveTab('data')}
          />
        </div>

        {/* Settings Content */}
        <div className="md:col-span-2 space-y-6">
          {activeTab === 'profile' && (
            <>
              {/* Business Profile Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-800">Business Profile</h3>
                  <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-black active:scale-95 transition-all">
                    <Save size={14} />
                    Save Changes
                  </button>
                </div>
                
                <div className="p-6 space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-slate-100 rounded-[32px] flex items-center justify-center text-slate-400 relative group cursor-pointer overflow-hidden border-2 border-dashed border-slate-200 hover:border-red-200">
                      <Building2 size={32} />
                      <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-black uppercase tracking-widest transition-opacity">
                        Change
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="font-black text-slate-900 text-lg">{activeShopInfo.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">Business ID: GST-992-001</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 rounded-md text-[10px] font-black uppercase tracking-wider">Verified Account</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <InputField 
                      label="Business Name" 
                      icon={<Building2 size={16} />} 
                      value={activeShopInfo.name}
                      onChange={(val) => setActiveShopInfo(prev => ({ ...prev, name: val }))}
                    />
                    <InputField 
                      label="Email Address" 
                      icon={<Mail size={16} />} 
                      value={activeShopInfo.email}
                      onChange={(val) => setActiveShopInfo(prev => ({ ...prev, email: val }))}
                    />
                    <InputField 
                      label="Phone Number" 
                      icon={<Phone size={16} />} 
                      value={activeShopInfo.phone}
                      onChange={(val) => setActiveShopInfo(prev => ({ ...prev, phone: val }))}
                    />
                    <InputField 
                      label="Website" 
                      icon={<Globe size={16} />} 
                      value={activeShopInfo.website}
                      onChange={(val) => setActiveShopInfo(prev => ({ ...prev, website: val }))}
                    />
                    <div className="sm:col-span-2">
                      <InputField 
                        label="Business Address" 
                        icon={<MapPin size={16} />} 
                        value={activeShopInfo.address}
                        onChange={(val) => setActiveShopInfo(prev => ({ ...prev, address: val }))}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Preferences Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-slate-50">
                  <h3 className="text-lg font-black text-slate-800">Operational Settings</h3>
                </div>
                <div className="p-6 space-y-4">
                  <ToggleItem 
                    title="Low Stock Alerts" 
                    description="Notify when products fall below threshold" 
                    enabled={notifications.lowStock}
                    onToggle={() => setNotifications(prev => ({ ...prev, lowStock: !prev.lowStock }))}
                  />
                  <ToggleItem 
                    title="Daily Summary Report" 
                    description="Receive end-of-day sales statistics" 
                    enabled={notifications.dailyReport}
                    onToggle={() => setNotifications(prev => ({ ...prev, dailyReport: !prev.dailyReport }))}
                  />
                  <ToggleItem 
                    title="Auto-Backup Data" 
                    description="Sync database changes to cloud storage hourly" 
                    enabled={true}
                    onToggle={() => {}}
                  />
                </div>
              </motion.div>
            </>
          )}

          {activeTab === 'staff' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-black text-slate-800">Staff Members</h3>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Manage logins and permissions</p>
                  </div>
                  <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-black active:scale-95 transition-all">
                    <Plus size={14} />
                    Add Staff
                  </button>
                </div>
                
                <div className="divide-y divide-slate-50">
                  {[
                    { name: 'Admin User', role: 'admin', email: 'admin@pos.com', avatar: 'AU' },
                    { name: 'Staff Member', role: 'staff', email: 'staff@pos.com', avatar: 'SM' },
                  ].map((staff) => (
                    <div key={staff.email} className="p-6 flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 text-sm">
                          {staff.avatar}
                        </div>
                        <div>
                          <p className="font-black text-slate-900">{staff.name}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-400">{staff.email}</span>
                            <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${staff.role === 'admin' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                              {staff.role}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-red-500 transition-all">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-red-500 transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 rounded-[32px] p-6 border border-amber-100">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 flex-shrink-0">
                    <ShieldAlert size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-amber-900 italic">Security Pro Tip</h4>
                    <p className="text-xs text-amber-700/80 font-bold leading-relaxed">
                      Only assign "Admin" roles to business owners or trusted managers. Staff roles are restricted from accessing reports, settings, and financial data.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden"
             >
               <div className="p-6 border-b border-slate-50">
                 <h3 className="text-lg font-black text-slate-800">Notification Channels</h3>
               </div>
               <div className="p-6 space-y-4">
                 <ToggleItem 
                   title="Email Notifications" 
                   description="Send alerts and reports to primary email" 
                   enabled={true}
                   onToggle={() => {}}
                 />
                 <ToggleItem 
                   title="Mobile Push Notifications" 
                   description="Alerts for low stock and high-value sales" 
                   enabled={false}
                   onToggle={() => {}}
                 />
                 <ToggleItem 
                   title="WhatsApp Alerts" 
                   description="Integrate with business WhatsApp number" 
                   enabled={false}
                   onToggle={() => {}}
                 />
               </div>
             </motion.div>
          )}

          {activeTab === 'security' && (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-6"
             >
               <div className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden">
                 <div className="p-6 border-b border-slate-50">
                   <h3 className="text-lg font-black text-slate-800">Account Security</h3>
                 </div>
                 <div className="p-6 space-y-6">
                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group cursor-pointer hover:bg-slate-100 transition-colors">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-red-500 transition-colors">
                         <Lock size={18} />
                       </div>
                       <div>
                         <p className="text-sm font-black text-slate-800">Change Password</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Last changed 3 months ago</p>
                       </div>
                     </div>
                     <ChevronRight size={16} className="text-slate-300" />
                   </div>

                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group cursor-pointer hover:bg-slate-100 transition-colors">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-red-500 transition-colors">
                         <Shield size={18} />
                       </div>
                       <div>
                         <p className="text-sm font-black text-slate-800">Two-Factor Authentication</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Add an extra layer of security</p>
                       </div>
                     </div>
                     <span className="px-2 py-1 bg-slate-200 text-slate-500 rounded text-[9px] font-black uppercase tracking-widest">Disabled</span>
                   </div>
                 </div>
               </div>

               <div className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden">
                 <div className="p-6 border-b border-slate-50">
                   <h3 className="text-lg font-black text-slate-800">Active Sessions</h3>
                 </div>
                 <div className="divide-y divide-slate-50">
                   <div className="p-4 px-6 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <Activity size={18} className="text-emerald-500" />
                       <div>
                         <p className="text-xs font-black text-slate-800 tracking-tight">iPhone 15 Pro • London, UK</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase">Current Session</p>
                       </div>
                     </div>
                   </div>
                   <div className="p-4 px-6 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <Activity size={18} className="text-slate-300" />
                       <div>
                         <p className="text-xs font-black text-slate-800 tracking-tight">Chrome • macOS • San Francisco, US</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase">2 days ago</p>
                       </div>
                     </div>
                     <button className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Revoke</button>
                   </div>
                 </div>
               </div>
             </motion.div>
          )}

          {activeTab === 'data' && (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-6"
             >
               <div className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden">
                 <div className="p-6 border-b border-slate-50">
                   <h3 className="text-lg font-black text-slate-800">Data Management</h3>
                 </div>
                 <div className="p-6 space-y-4">
                   <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-[28px] border border-slate-100 hover:bg-slate-100 transition-colors group">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-red-500">
                         <Download size={18} />
                       </div>
                       <div className="text-left">
                         <h4 className="text-sm font-black text-slate-800">Export All Data</h4>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Download backup in JSON format</p>
                       </div>
                     </div>
                     <ChevronRight size={16} className="text-slate-300" />
                   </button>

                   <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-[28px] border border-slate-100 hover:bg-slate-100 transition-colors group">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-red-500">
                         <Upload size={18} />
                       </div>
                       <div className="text-left">
                         <h4 className="text-sm font-black text-slate-800">Import Data</h4>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Restore business from external backup</p>
                       </div>
                     </div>
                     <ChevronRight size={16} className="text-slate-300" />
                   </button>
                 </div>
               </div>

               <div className="bg-white rounded-[40px] border-2 border-slate-50 shadow-sm overflow-hidden">
                 <div className="p-6 border-b border-slate-50">
                   <h3 className="text-lg font-black text-slate-800">Database Health</h3>
                 </div>
                 <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                      <HardDrive size={24} className="text-slate-400" />
                      <div className="flex-1">
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                          <span>Local Storage Usage</span>
                          <span>12.4 MB / 50 MB</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-[25%]" />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase text-center px-4">
                      Golden Style POS uses advanced local persistence with cloud syncing. Your data is encrypted and stored locally for maximum speed.
                    </p>
                 </div>
               </div>
             </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function SettingsNavButton({ icon, label, onClick, active = false }: { icon: React.ReactNode, label: string, onClick: () => void, active?: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 rounded-[24px] transition-all group ${active ? 'bg-red-50 text-red-600 shadow-sm shadow-red-100' : 'hover:bg-slate-50 text-slate-500'}`}
    >
      <div className="flex items-center gap-3">
        <div className={`${active ? 'text-red-600' : 'text-slate-400 group-hover:text-slate-600'} transition-colors`}>
          {icon}
        </div>
        <span className="text-sm font-black uppercase tracking-widest">{label}</span>
      </div>
      <ChevronRight size={16} className={active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 transition-opacity'} />
    </button>
  );
}

function InputField({ label, icon, value, onChange }: { label: string, icon: React.ReactNode, value: string, onChange: (val: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-500 transition-colors">
          {icon}
        </div>
        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/10 rounded-[20px] py-3 pl-12 pr-4 text-sm font-bold outline-none transition-all"
        />
      </div>
    </div>
  );
}

function ToggleItem({ title, description, enabled, onToggle }: { title: string, description: string, enabled: boolean, onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-[28px] border border-slate-100">
      <div className="space-y-0.5">
        <h4 className="text-sm font-black text-slate-800">{title}</h4>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{description}</p>
      </div>
      <button 
        onClick={onToggle}
        className={`w-12 h-6 rounded-full relative transition-colors ${enabled ? 'bg-red-500' : 'bg-slate-300'}`}
      >
        <motion.div 
          animate={{ x: enabled ? 26 : 2 }}
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}
