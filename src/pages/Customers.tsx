import React, { useState, ReactNode, ReactElement, cloneElement, FormEvent } from 'react';
import { 
  Users, UserPlus, Search, Phone, Mail, 
  MapPin, Clock, DollarSign, ChevronRight, 
  MoreVertical, MessageSquare, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';
import { formatCurrency, cn } from '../lib/utils';
import { Customer } from '../types';

export default function Customers() {
  const { customers, addCustomer } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Customers</h1>
          <p className="text-xs text-slate-500 font-medium">{customers.length} total contacts</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-red-600 text-white p-2.5 rounded-2xl shadow-lg shadow-red-100 active:scale-95 transition-transform"
        >
          <UserPlus className="w-6 h-6" />
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search customers..." 
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-red-500 transition-all outline-none"
        />
      </div>

      {/* Customer List */}
      <div className="space-y-3">
        {filteredCustomers.map(customer => (
          <motion.div 
            key={customer.id}
            layoutId={customer.id}
            onClick={() => setSelectedCustomer(customer)}
            className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 active:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-bold text-lg">
              {customer.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-800 truncate">{customer.name}</h3>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {customer.phone}
                </span>
                {customer.balance > 0 && (
                  <span className="text-[10px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-bold">
                    Due: {formatCurrency(customer.balance)}
                  </span>
                )}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          </motion.div>
        ))}
      </div>

      {/* Customer Detail Overlay */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-[120] flex flex-col justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setSelectedCustomer(null)}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative bg-white rounded-t-[40px] shadow-2xl p-6 h-[85vh] flex flex-col"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" onClick={() => setSelectedCustomer(null)} />
              
              <div className="flex items-start justify-between mb-8">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-600 font-black text-2xl">
                    {selectedCustomer.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">{selectedCustomer.name}</h2>
                    <p className="text-sm text-slate-500 font-medium">Customer since {new Date(selectedCustomer.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <button className="p-2 bg-slate-100 rounded-full">
                  <MoreVertical className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-emerald-50 p-4 rounded-3xl border border-emerald-100">
                  <p className="text-[10px] text-emerald-600 font-black uppercase mb-1">Total Spent</p>
                  <p className="text-xl font-black text-emerald-700">{formatCurrency(selectedCustomer.total_spent)}</p>
                </div>
                <div className={cn("p-4 rounded-3xl border", selectedCustomer.balance > 0 ? "bg-red-50 border-red-100" : "bg-slate-50 border-slate-100")}>
                  <p className={cn("text-[10px] font-black uppercase mb-1", selectedCustomer.balance > 0 ? "text-red-600" : "text-slate-500")}>Current Balance</p>
                  <p className={cn("text-xl font-black", selectedCustomer.balance > 0 ? "text-red-700" : "text-slate-700")}>{formatCurrency(selectedCustomer.balance)}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Contact Info</h4>
                  <div className="space-y-3">
                    <ContactRow icon={<Phone />} label="Phone" value={selectedCustomer.phone} action="Call" />
                    <ContactRow icon={<MessageSquare />} label="WhatsApp" value={selectedCustomer.phone} action="Chat" />
                    {selectedCustomer.email && <ContactRow icon={<Mail />} label="Email" value={selectedCustomer.email} action="Send" />}
                    {selectedCustomer.address && <ContactRow icon={<MapPin />} label="Address" value={selectedCustomer.address} action="Map" />}
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Activity</h4>
                  <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-4 rounded-2xl">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <span>Last visit: {selectedCustomer.last_visit ? new Date(selectedCustomer.last_visit).toLocaleDateString() : 'Never'}</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex gap-3 pt-6 border-t border-slate-100">
                <button className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold text-slate-600">View Transactions</button>
                <button className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-100">Receive Payment</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AddCustomerModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={addCustomer} />
    </div>
  );
}

function ContactRow({ icon, label, value, action }: { icon: ReactNode, label: string, value: string, action: string }) {
  return (
    <div className="flex items-center justify-between p-1">
      <div className="flex gap-3 items-center">
        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
          {icon}
        </div>
        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase">{label}</p>
          <p className="text-sm font-bold text-slate-800">{value}</p>
        </div>
      </div>
      <button className="text-xs font-black text-red-600 bg-red-50 px-4 py-2 rounded-xl flex items-center gap-1.5">
        {action}
        <ExternalLink className="w-3 h-3" />
      </button>
    </div>
  );
}

function AddCustomerModal({ isOpen, onClose, onAdd }: any) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', address: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const added = await onAdd(formData);
    if (added) {
      onClose();
      setFormData({ name: '', phone: '', email: '', address: '' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-sm rounded-[32px] p-6 shadow-2xl">
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <UserPlus className="w-6 h-6 text-red-600" />
              Add Customer
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <InputField label="Full Name" value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} placeholder="e.g. Hassan Mohammed" required />
              <InputField label="Phone Number" value={formData.phone} onChange={(v: string) => setFormData({...formData, phone: v})} placeholder="+252..." required />
              <InputField label="Email" value={formData.email} onChange={(v: string) => setFormData({...formData, email: v})} placeholder="Optional" type="email" />
              <InputField label="Address" value={formData.address} onChange={(v: string) => setFormData({...formData, address: v})} placeholder="Optional" />
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 py-4 font-bold text-slate-400">Cancel</button>
                <button type="submit" className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-100">Save Customer</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function InputField({ label, value, onChange, placeholder, type = 'text', required = false }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider ml-1">{label}</label>
      <input 
        type={type} required={required} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-4 py-3.5 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-50 transition-all outline-none text-sm font-medium"
      />
    </div>
  );
}
