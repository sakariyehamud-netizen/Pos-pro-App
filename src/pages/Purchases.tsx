import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Filter, ChevronRight, 
  ShoppingBag, Calendar, User, 
  CheckCircle2, Clock, X, AlertCircle,
  Truck, ArrowUpRight
} from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { PurchaseOrder } from '../types';

export default function Purchases() {
  const { purchases, suppliers, products, addPurchase } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filteredPurchases = purchases.filter(p => 
    p.po_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.supplierName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Purchases</h1>
          <p className="text-sm font-medium text-slate-500">Manage stock procurement and orders</p>
        </div>
        <button 
          onClick={() => setIsAddOpen(true)}
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-lg shadow-red-100 transition-all active:scale-95"
        >
          <Plus size={20} />
          New Purchase
        </button>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-red-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search PO # or supplier..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[24px] text-sm font-bold focus:border-red-500/20 focus:outline-none transition-all shadow-sm"
          />
        </div>
        <button className="p-4 bg-white border-2 border-slate-100 rounded-[24px] text-slate-500 hover:bg-slate-50 transition-colors">
          <Filter size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredPurchases.length > 0 ? (
            filteredPurchases.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-5 rounded-[32px] border-2 border-slate-50 shadow-sm relative overflow-hidden group"
              >
                <div className="flex items-start justify-between relative z-10">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded-lg uppercase tracking-wider">{p.po_no}</span>
                      <StatusBadge status={p.status} />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 group-hover:text-red-600 transition-colors">{p.supplierName}</h3>
                      <div className="flex items-center gap-3 text-slate-400 text-xs font-bold mt-1">
                        <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(p.timestamp).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1"><ShoppingBag size={12} /> {p.items.length} items</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-slate-900">${p.total.toLocaleString()}</p>
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest",
                      p.payment_status === 'Paid' ? "text-emerald-500" : "text-amber-500"
                    )}>{p.payment_status}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {p.items.slice(0, 3).map((item, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                        {item.name.charAt(0)}
                      </div>
                    ))}
                    {p.items.length > 3 && (
                      <div className="w-8 h-8 rounded-full bg-red-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-red-600">
                        +{p.items.length - 3}
                      </div>
                    )}
                  </div>
                  <button className="text-xs font-black text-red-600 flex items-center gap-1 hover:gap-2 transition-all">
                    View Details <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Truck size={40} />
              </div>
              <p className="text-slate-400 font-bold">No purchase orders found</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      <AddPurchaseModal 
        isOpen={isAddOpen} 
        onClose={() => setIsAddOpen(false)} 
        suppliers={suppliers} 
        products={products}
        onAdd={addPurchase}
      />
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors = {
    'Received': 'bg-emerald-50 text-emerald-600',
    'Pending': 'bg-amber-50 text-amber-600',
    'Cancelled': 'bg-red-50 text-red-600'
  };
  const icons = {
    'Received': <CheckCircle2 size={12} />,
    'Pending': <Clock size={12} />,
    'Cancelled': <AlertCircle size={12} />
  };
  return (
    <span className={cn("px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1", colors[status as keyof typeof colors])}>
      {icons[status as keyof typeof icons]} {status}
    </span>
  );
}

function AddPurchaseModal({ isOpen, onClose, suppliers, products, onAdd }: any) {
  const [selectedSupplier, setSelectedSupplier] = useState('');
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [status, setStatus] = useState<'Pending' | 'Received'>('Pending');

  const addItem = (prod: any) => {
    setSelectedItems(prev => {
      const exists = prev.find(i => i.productId === prod.id);
      if (exists) return prev;
      return [...prev, { productId: prod.id, name: prod.name, cost: prod.cost, quantity: 1, total: prod.cost }];
    });
  };

  const updateQty = (id: string, qty: number) => {
    setSelectedItems(prev => prev.map(item => 
      item.productId === id ? { ...item, quantity: qty, total: qty * item.cost } : item
    ));
  };

  const removeItem = (id: string) => {
    setSelectedItems(prev => prev.filter(i => i.productId !== id));
  };

  const total = selectedItems.reduce((sum, i) => sum + i.total, 0);

  const handleSubmit = async () => {
    if (!selectedSupplier || selectedItems.length === 0) return;
    const supplier = suppliers.find((s: any) => s.id === selectedSupplier);
    const success = await onAdd({
      supplierId: selectedSupplier,
      supplierName: supplier?.name || 'Unknown',
      items: selectedItems,
      total,
      status,
      payment_status: 'Unpaid'
    });
    if (success) {
      onClose();
      setSelectedItems([]);
      setSelectedSupplier('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            onClick={onClose} 
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }} 
            className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-800">New Purchase Order</h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Supplier</label>
                <select 
                  value={selectedSupplier}
                  onChange={(e) => setSelectedSupplier(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 rounded-2xl py-4 px-6 text-sm font-bold outline-none appearance-none"
                >
                  <option value="">Select Supplier</option>
                  {suppliers.map((s: any) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Items</label>
                  <div className="text-[10px] font-black text-red-600 uppercase tracking-widest">{selectedItems.length} selected</div>
                </div>

                <div className="space-y-2">
                  {selectedItems.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div>
                        <p className="text-sm font-black text-slate-800">{item.name}</p>
                        <p className="text-[10px] font-bold text-slate-400">Unit Cost: ${item.cost}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-white rounded-xl border border-slate-100 p-1">
                          <button onClick={() => updateQty(item.productId, Math.max(1, item.quantity - 1))} className="p-1 text-slate-400 hover:text-red-500"><X size={14} className="rotate-45" /></button>
                          <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                          <button onClick={() => updateQty(item.productId, item.quantity + 1)} className="p-1 text-slate-400 hover:text-red-500"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeItem(item.productId)} className="text-red-500"><X size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <p className="col-span-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Add Product</p>
                  {products.slice(0, 4).map((p: any) => (
                    <button 
                      key={p.id}
                      onClick={() => addItem(p)}
                      className="text-left p-3 bg-white border border-slate-100 rounded-xl hover:bg-red-50 transition-colors group"
                    >
                      <p className="text-xs font-bold text-slate-700 group-hover:text-red-600 transition-colors uppercase">{p.name}</p>
                      <p className="text-[10px] text-slate-400">Stock: {p.stock_qty}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Order Status</label>
                <div className="flex gap-2">
                  {['Pending', 'Received'].map((s: any) => (
                    <button
                      key={s}
                      onClick={() => setStatus(s)}
                      className={cn(
                        "flex-1 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                        status === s ? "bg-slate-900 text-white shadow-lg" : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-t-[40px] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Order</p>
                <p className="text-2xl font-black text-slate-900">${total.toLocaleString()}</p>
              </div>
              <button 
                onClick={handleSubmit}
                disabled={!selectedSupplier || selectedItems.length === 0}
                className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-[28px] font-black text-sm shadow-xl shadow-red-100 transition-all active:scale-95 disabled:opacity-50"
              >
                Create Order
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
