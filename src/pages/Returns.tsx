import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RotateCcw, Search, Filter, 
  ArrowLeftRight, ShoppingBag, 
  User, Calendar, X, AlertCircle,
  Truck, ArrowRight, UserPlus
} from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { SalesReturn, PurchaseReturn } from '../types';

export default function Returns() {
  const { salesReturns, purchaseReturns, transactions, purchases, addSalesReturn, addPurchaseReturn } = useApp();
  const [activeTab, setActiveTab] = useState<'sales' | 'purchases'>('sales');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSalesAddOpen, setIsSalesAddOpen] = useState(false);
  const [isPurchaseAddOpen, setIsPurchaseAddOpen] = useState(false);

  const filteredSales = salesReturns.filter(r => 
    r.return_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPurchases = purchaseReturns.filter(r => 
    r.return_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.supplierName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Returns</h1>
          <p className="text-sm font-medium text-slate-500">Manage customer and supplier returns</p>
        </div>
        <button 
          onClick={() => activeTab === 'sales' ? setIsSalesAddOpen(true) : setIsPurchaseAddOpen(true)}
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-lg shadow-red-100 transition-all active:scale-95"
        >
          <RotateCcw size={20} />
          {activeTab === 'sales' ? 'New Sales Return' : 'New Purchase Return'}
        </button>
      </div>

      <div className="flex p-1.5 bg-slate-100 rounded-[28px] max-w-sm">
        <button 
          onClick={() => setActiveTab('sales')}
          className={cn(
            "flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-[22px] transition-all",
            activeTab === 'sales' ? "bg-white text-red-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
          )}
        >
          Sales Returns
        </button>
        <button 
          onClick={() => setActiveTab('purchases')}
          className={cn(
            "flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-[22px] transition-all",
            activeTab === 'purchases' ? "bg-white text-red-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
          )}
        >
          Purchase Returns
        </button>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-red-500 transition-colors" />
          <input 
            type="text" 
            placeholder={activeTab === 'sales' ? "Search return # or customer..." : "Search return # or supplier..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[24px] text-sm font-bold focus:border-red-500/20 focus:outline-none transition-all shadow-sm"
          />
        </div>
        <button className="p-4 bg-white border-2 border-slate-100 rounded-[24px] text-slate-500 hover:bg-slate-50 transition-colors">
          <Filter size={20} />
        </button>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {activeTab === 'sales' ? (
            <motion.div 
              key="sales"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3"
            >
              {filteredSales.length > 0 ? (
                filteredSales.map((r, idx) => (
                  <ReturnCard key={r.id} ret={r} type="Sales" idx={idx} />
                ))
              ) : (
                <EmptyState icon={<RotateCcw />} text="No sales returns found" />
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="purchases"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3"
            >
              {filteredPurchases.length > 0 ? (
                filteredPurchases.map((r, idx) => (
                  <ReturnCard key={r.id} ret={r} type="Purchase" idx={idx} />
                ))
              ) : (
                <EmptyState icon={<Truck />} text="No purchase returns found" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AddSalesReturnModal 
        isOpen={isSalesAddOpen} 
        onClose={() => setIsSalesAddOpen(false)} 
        onAdd={addSalesReturn}
        transactions={transactions}
      />

      <AddPurchaseReturnModal 
        isOpen={isPurchaseAddOpen} 
        onClose={() => setIsPurchaseAddOpen(false)} 
        onAdd={addPurchaseReturn}
        purchases={purchases}
      />
    </div>
  );
}

function AddSalesReturnModal({ isOpen, onClose, onAdd, transactions }: any) {
  const [transactionId, setTransactionId] = useState('');
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [customerName, setCustomerName] = useState('');

  const handleTransactionChange = (id: string) => {
    setTransactionId(id);
    const tx = transactions.find((t: any) => t.id === id || t.invoice_no === id);
    if (tx) {
      setCustomerName(tx.customerName);
      setSelectedItems(tx.items.map((item: any) => ({
        productId: item.productId,
        name: item.name,
        quantity: 1,
        maxQuantity: item.quantity,
        refundAmount: item.price,
        reason: 'Defective'
      })));
    } else {
      setCustomerName('');
      setSelectedItems([]);
    }
  };

  const updateItem = (productId: string, updates: any) => {
    setSelectedItems(prev => prev.map(item => 
      item.productId === productId ? { ...item, ...updates } : item
    ));
  };

  const removeItem = (productId: string) => {
    setSelectedItems(prev => prev.filter(i => i.productId !== productId));
  };

  const totalRefund = selectedItems.reduce((sum, item) => sum + (item.refundAmount * item.quantity), 0);

  const handleSubmit = async () => {
    if (!transactionId || selectedItems.length === 0) return;
    const success = await onAdd({
      transactionId,
      customerName,
      items: selectedItems.map(({ maxQuantity, ...rest }) => rest),
      totalRefund,
      status: 'Completed'
    });
    if (success) {
      onClose();
      setTransactionId('');
      setSelectedItems([]);
      setCustomerName('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }} 
            className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-800">Log Sales Return</h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Transaction / Invoice #</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Enter invoice #..." 
                      value={transactionId}
                      onChange={(e) => handleTransactionChange(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold outline-none"
                    />
                  </div>
                </div>

                {customerName && (
                  <div className="p-4 bg-blue-50 rounded-2xl flex items-center gap-3 border border-blue-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Customer</p>
                      <p className="text-sm font-black text-blue-900">{customerName}</p>
                    </div>
                  </div>
                )}
              </div>

              {selectedItems.length > 0 && (
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Returned Items</label>
                  <div className="space-y-3">
                    {selectedItems.map((item) => (
                      <div key={item.productId} className="p-4 bg-slate-50 rounded-[28px] border border-slate-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{item.name}</p>
                          <button onClick={() => removeItem(item.productId)} className="text-red-500"><X size={16} /></button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quantity</span>
                            <div className="flex items-center bg-white rounded-xl border border-slate-100 p-1">
                              <button onClick={() => updateItem(item.productId, { quantity: Math.max(1, item.quantity - 1) })} className="p-1 px-2 text-slate-400 hover:text-red-500 font-bold">-</button>
                              <span className="flex-1 text-center text-xs font-black">{item.quantity}</span>
                              <button onClick={() => updateItem(item.productId, { quantity: Math.min(item.maxQuantity, item.quantity + 1) })} className="p-1 px-2 text-slate-400 hover:text-red-500 font-bold">+</button>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Refund Amt</span>
                            <input 
                              type="number"
                              value={item.refundAmount}
                              onChange={(e) => updateItem(item.productId, { refundAmount: Number(e.target.value) })}
                              className="w-full bg-white border border-slate-100 rounded-xl p-2 text-xs font-black focus:border-red-500/20 outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Reason</span>
                          <select 
                            value={item.reason}
                            onChange={(e) => updateItem(item.productId, { reason: e.target.value })}
                            className="w-full bg-white border border-slate-100 rounded-xl p-2 text-xs font-bold focus:border-red-500/20 outline-none"
                          >
                            <option>Defective</option>
                            <option>Wrong Item</option>
                            <option>Customer Changed Mind</option>
                            <option>Damaged in Shipping</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-slate-50 rounded-t-[40px] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Refund</p>
                <p className="text-2xl font-black text-slate-900">${totalRefund.toLocaleString()}</p>
              </div>
              <button 
                onClick={handleSubmit}
                disabled={!transactionId || selectedItems.length === 0}
                className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-[28px] font-black text-sm shadow-xl shadow-red-100 transition-all active:scale-95 disabled:opacity-50"
              >
                Log Return
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function AddPurchaseReturnModal({ isOpen, onClose, onAdd, purchases }: any) {
  const [purchaseOrderId, setPurchaseOrderId] = useState('');
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [supplierName, setSupplierName] = useState('');

  const handlePurchaseOrderChange = (id: string) => {
    setPurchaseOrderId(id);
    const po = purchases.find((p: any) => p.id === id || p.po_no === id);
    if (po) {
      setSupplierName(po.supplierName);
      setSelectedItems(po.items.map((item: any) => ({
        productId: item.productId,
        name: item.name,
        quantity: 1,
        maxQuantity: item.quantity,
        refundAmount: item.cost,
        reason: 'Defective'
      })));
    } else {
      setSupplierName('');
      setSelectedItems([]);
    }
  };

  const updateItem = (productId: string, updates: any) => {
    setSelectedItems(prev => prev.map(item => 
      item.productId === productId ? { ...item, ...updates } : item
    ));
  };

  const removeItem = (productId: string) => {
    setSelectedItems(prev => prev.filter(i => i.productId !== productId));
  };

  const totalRefund = selectedItems.reduce((sum, item) => sum + (item.refundAmount * item.quantity), 0);

  const handleSubmit = async () => {
    if (!purchaseOrderId || selectedItems.length === 0) return;
    const success = await onAdd({
      purchaseOrderId,
      supplierName,
      items: selectedItems.map(({ maxQuantity, ...rest }) => rest),
      totalRefund,
      status: 'Completed'
    });
    if (success) {
      onClose();
      setPurchaseOrderId('');
      setSelectedItems([]);
      setSupplierName('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }} 
            className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-800">Log Purchase Return</h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Purchase Order #</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Enter PO #..." 
                      value={purchaseOrderId}
                      onChange={(e) => handlePurchaseOrderChange(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold outline-none"
                    />
                  </div>
                </div>

                {supplierName && (
                  <div className="p-4 bg-emerald-50 rounded-2xl flex items-center gap-3 border border-emerald-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                      <Truck size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Supplier</p>
                      <p className="text-sm font-black text-emerald-900">{supplierName}</p>
                    </div>
                  </div>
                )}
              </div>

              {selectedItems.length > 0 && (
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Returned Items</label>
                  <div className="space-y-3">
                    {selectedItems.map((item) => (
                      <div key={item.productId} className="p-4 bg-slate-50 rounded-[28px] border border-slate-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{item.name}</p>
                          <button onClick={() => removeItem(item.productId)} className="text-red-500"><X size={16} /></button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quantity</span>
                            <div className="flex items-center bg-white rounded-xl border border-slate-100 p-1">
                              <button onClick={() => updateItem(item.productId, { quantity: Math.max(1, item.quantity - 1) })} className="p-1 px-2 text-slate-400 hover:text-red-500 font-bold">-</button>
                              <span className="flex-1 text-center text-xs font-black">{item.quantity}</span>
                              <button onClick={() => updateItem(item.productId, { quantity: Math.min(item.maxQuantity, item.quantity + 1) })} className="p-1 px-2 text-slate-400 hover:text-red-500 font-bold">+</button>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Refund Amt</span>
                            <input 
                              type="number"
                              value={item.refundAmount}
                              onChange={(e) => updateItem(item.productId, { refundAmount: Number(e.target.value) })}
                              className="w-full bg-white border border-slate-100 rounded-xl p-2 text-xs font-black focus:border-red-500/20 outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Reason</span>
                          <select 
                            value={item.reason}
                            onChange={(e) => updateItem(item.productId, { reason: e.target.value })}
                            className="w-full bg-white border border-slate-100 rounded-xl p-2 text-xs font-bold focus:border-red-500/20 outline-none"
                          >
                            <option>Defective</option>
                            <option>Damaged</option>
                            <option>Expired</option>
                            <option>Wrong Specification</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-slate-50 rounded-t-[40px] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Refund</p>
                <p className="text-2xl font-black text-slate-900">${totalRefund.toLocaleString()}</p>
              </div>
              <button 
                onClick={handleSubmit}
                disabled={!purchaseOrderId || selectedItems.length === 0}
                className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-[28px] font-black text-sm shadow-xl shadow-red-100 transition-all active:scale-95 disabled:opacity-50"
              >
                Log Return
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ReturnCard({ ret, type, idx }: { ret: any, type: 'Sales' | 'Purchase', idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.05 }}
      className="bg-white p-5 rounded-[32px] border-2 border-slate-50 shadow-sm hover:border-red-100 transition-colors group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg",
            type === 'Sales' ? "bg-blue-500" : "bg-slate-900"
          )}>
            {type === 'Sales' ? <User size={18} /> : <Truck size={18} />}
          </div>
          <div>
            <h4 className="font-black text-slate-800 text-sm">{type === 'Sales' ? ret.customerName : ret.supplierName}</h4>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{ret.return_no}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-black text-red-600">-${ret.totalRefund.toLocaleString()}</p>
          <p className="text-[10px] font-bold text-slate-400">{new Date(ret.timestamp).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="bg-slate-50 rounded-2xl p-3 flex flex-col gap-2">
        {ret.items.map((item: any, i: number) => (
          <div key={i} className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-slate-600">{item.quantity}x {item.name}</span>
            <span className="text-slate-400 italic">"{item.reason}"</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-wider rounded-lg">Completed</span>
        <button className="text-[10px] font-black text-red-600 uppercase tracking-widest flex items-center gap-1">Details <ArrowRight size={12} /></button>
      </div>
    </motion.div>
  );
}

function EmptyState({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="py-20 text-center space-y-4">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
        {icon}
      </div>
      <p className="text-slate-400 font-bold">{text}</p>
    </div>
  );
}
