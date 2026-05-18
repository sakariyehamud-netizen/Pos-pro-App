import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Filter, Receipt, 
  Calendar, Wallet, CreditCard, 
  DollarSign, X, ArrowDownRight,
  TrendingDown, LayoutGrid
} from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { Expense } from '../types';

export default function Expenses() {
  const { expenses, addExpense } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filteredExpenses = expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Expenses</h1>
          <p className="text-sm font-medium text-slate-500">Track and manage business costs</p>
        </div>
        <button 
          onClick={() => setIsAddOpen(true)}
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-lg shadow-red-100 transition-all active:scale-95"
        >
          <Plus size={20} />
          Add Expense
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-white p-6 rounded-[32px] border-2 border-slate-50 shadow-sm"
        >
          <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mb-4">
            <TrendingDown size={20} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Monthly</p>
          <p className="text-2xl font-black text-slate-900">${totalExpenses.toLocaleString()}</p>
        </motion.div>
        
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-white p-6 rounded-[32px] border-2 border-slate-50 shadow-sm"
        >
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4">
            <LayoutGrid size={20} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Categories</p>
          <p className="text-2xl font-black text-slate-900">5</p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-white p-6 rounded-[32px] border-2 border-slate-50 shadow-sm"
        >
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
            <Receipt size={20} />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Entries</p>
          <p className="text-2xl font-black text-slate-900">{expenses.length}</p>
        </motion.div>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-red-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search description or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[24px] text-sm font-bold focus:border-red-500/20 focus:outline-none transition-all shadow-sm"
          />
        </div>
        <button className="p-4 bg-white border-2 border-slate-100 rounded-[24px] text-slate-500 hover:bg-slate-50 transition-colors">
          <Filter size={20} />
        </button>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((e, idx) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-4 rounded-[28px] border-2 border-slate-50 shadow-sm flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg",
                    e.category === 'Rent' ? "bg-slate-900" : 
                    e.category === 'Utilities' ? "bg-amber-500" : 
                    e.category === 'Marketing' ? "bg-red-500" : "bg-blue-500"
                  )}>
                    <CategoryIcon category={e.category} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-sm">{e.description}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{e.category} • {e.payment_method}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900">-${e.amount.toLocaleString()}</p>
                  <p className="text-[10px] font-medium text-slate-400">{new Date(e.date).toLocaleDateString()}</p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Wallet size={40} />
              </div>
              <p className="text-slate-400 font-bold">No expenses logged</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      <AddExpenseModal 
        isOpen={isAddOpen} 
        onClose={() => setIsAddOpen(false)} 
        onAdd={addExpense}
      />
    </div>
  );
}

function CategoryIcon({ category }: { category: string }) {
  if (category === 'Rent') return <LayoutGrid size={20} />;
  if (category === 'Utilities') return <DollarSign size={20} />;
  if (category === 'Marketing') return <ArrowDownRight size={20} />;
  return <Receipt size={20} />;
}

function AddExpenseModal({ isOpen, onClose, onAdd }: any) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Rent');
  const [description, setDescription] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  const handleSubmit = async () => {
    if (!amount || !description) return;
    const success = await onAdd({
      amount: Number(amount),
      category,
      description,
      payment_method: paymentMethod,
    });
    if (success) {
      onClose();
      setAmount('');
      setDescription('');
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
            className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">New Expense</h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-red-50 transition-colors"><X size={20} /></button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Amount</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
                  <input 
                    type="number" 
                    placeholder="0.00" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 rounded-2xl py-4 pl-10 pr-6 text-2xl font-black outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Rent', 'Utilities', 'Salaries', 'Marketing', 'Maintenance', 'Other'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={cn(
                        "py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                        category === cat ? "bg-slate-900 text-white shadow-lg" : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                <textarea 
                  placeholder="What was this for?" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 rounded-2xl py-4 px-6 text-sm font-bold resize-none h-24 outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payment Method</label>
                <div className="flex gap-2">
                  {['Cash', 'Bank Transfer', 'Card'].map((pm) => (
                    <button
                      key={pm}
                      onClick={() => setPaymentMethod(pm)}
                      className={cn(
                        "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                        paymentMethod === pm ? "bg-slate-900 text-white shadow-lg" : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                      )}
                    >
                      {pm}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={handleSubmit}
              className="w-full mt-8 py-5 bg-red-600 hover:bg-red-700 text-white rounded-[28px] font-black text-sm shadow-xl shadow-red-100 transition-all active:scale-[0.98]"
            >
              Save Expense
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
