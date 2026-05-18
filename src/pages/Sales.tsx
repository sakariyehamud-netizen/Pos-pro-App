import React, { useState } from 'react';
import { 
  History, Search, Filter, Calendar, 
  ChevronRight, Receipt, User, Clock, 
  DollarSign, Download, ExternalLink, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';
import { formatCurrency, cn } from '../lib/utils';
import { Transaction } from '../types';

export default function Sales() {
  const { transactions } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSale, setSelectedSale] = useState<Transaction | null>(null);

  const filteredSales = transactions.filter(s => 
    s.invoice_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Sales History</h1>
          <p className="text-xs text-slate-500 font-medium">{transactions.length} total transactions</p>
        </div>
        <button className="bg-white p-2.5 rounded-2xl border border-slate-200 text-slate-400 active:scale-95 transition-transform">
          <Calendar className="w-6 h-6" />
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search invoice or customer..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-red-500 transition-all outline-none"
          />
        </div>
        <button className="bg-white px-4 rounded-2xl border border-slate-200 text-slate-600">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Sales List */}
      <div className="space-y-3">
        {filteredSales.map(sale => (
          <motion.div 
            key={sale.id}
            layoutId={sale.id}
            onClick={() => setSelectedSale(sale)}
            className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4 active:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg",
              sale.status === 'Paid' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
            )}>
              <Receipt className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 truncate">{sale.invoice_no}</h3>
                <span className="text-sm font-black text-slate-900">{formatCurrency(sale.total)}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 uppercase tracking-wider">
                  <User className="w-3 h-3" /> {sale.customerName}
                </span>
                <span className="w-1 h-1 bg-slate-200 rounded-full" />
                <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 uppercase tracking-wider">
                  <Clock className="w-3 h-3" /> {new Date(sale.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          </motion.div>
        ))}

        {filteredSales.length === 0 && (
          <div className="text-center py-12 opacity-50 space-y-2">
            <History className="w-12 h-12 mx-auto text-slate-300" />
            <p className="text-sm font-medium text-slate-400">No transactions found</p>
          </div>
        )}
      </div>

      {/* Sale Detail Overlay */}
      <AnimatePresence>
        {selectedSale && (
          <div className="fixed inset-0 z-[120] flex flex-col justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setSelectedSale(null)}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative bg-white rounded-t-[40px] shadow-2xl p-6 h-[90vh] flex flex-col"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" onClick={() => setSelectedSale(null)} />
              
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded uppercase tracking-widest">
                      {selectedSale.status}
                    </span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {selectedSale.payment_method}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{selectedSale.invoice_no}</h2>
                  <p className="text-xs text-slate-500 font-medium">{new Date(selectedSale.timestamp).toLocaleString()}</p>
                </div>
                <button 
                  onClick={() => setSelectedSale(null)}
                  className="p-2 bg-slate-100 rounded-full"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="bg-slate-50 rounded-3xl p-5 mb-6 border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-slate-400 shadow-sm">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Customer</p>
                      <p className="text-sm font-bold text-slate-800">{selectedSale.customerName}</p>
                    </div>
                  </div>
                  <button className="text-red-600 text-[10px] font-black flex items-center gap-1 uppercase bg-white px-3 py-1.5 rounded-xl shadow-sm">
                    Profile <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
                
                <div className="space-y-3 pt-4 border-t border-slate-200/50">
                  {selectedSale.items.map((item: any, i: number) => (
                    <div key={i} className="flex justify-between items-center">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-800 truncate">{item.name}</p>
                        <p className="text-[10px] text-slate-500">{item.quantity} x {formatCurrency(item.price)}</p>
                      </div>
                      <p className="text-sm font-black text-slate-900">{formatCurrency(item.total)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 mb-8 px-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="text-slate-800 font-bold">{formatCurrency(selectedSale.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Tax & Fees</span>
                  <span className="text-slate-800 font-bold">{formatCurrency(selectedSale.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Discount</span>
                  <span className="text-red-500 font-bold">-{formatCurrency(selectedSale.discount)}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-slate-100">
                  <span className="text-lg font-black text-slate-900">Total Paid</span>
                  <span className="text-xl font-black text-red-600">{formatCurrency(selectedSale.total)}</span>
                </div>
              </div>

              <div className="mt-auto flex gap-3 pt-6 border-t border-slate-100">
                <button className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold text-slate-600 flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" /> 
                  PDF
                </button>
                <button className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-100 flex items-center justify-center gap-2">
                  <Receipt className="w-5 h-5" />
                  Print
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
