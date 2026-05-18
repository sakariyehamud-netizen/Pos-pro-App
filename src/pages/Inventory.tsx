import React, { useState } from 'react';
import { 
  Package, Search, Filter, Plus, 
  BarChart3, AlertTriangle, ChevronRight, 
  Settings2, ArrowUpRight, ArrowDownRight,
  MoreVertical, Edit3, Trash2, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';
import { formatCurrency, cn } from '../lib/utils';
import { Product } from '../types';

export default function Inventory() {
  const { products, addProduct, updateProduct } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockCount = products.filter(p => p.stock_qty <= p.alert_qty).length;
  const totalValue = products.reduce((sum, p) => sum + (p.cost * p.stock_qty), 0);

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Inventory</h1>
          <p className="text-xs text-slate-500 font-medium">{products.length} total items in stock</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-red-600 text-white p-2.5 rounded-2xl shadow-lg shadow-red-100 active:scale-95 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-col gap-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Inventory Value</p>
          <p className="text-lg font-black text-slate-900">{formatCurrency(totalValue)}</p>
          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold bg-emerald-50 w-fit px-1.5 py-0.5 rounded-full mt-1">
            <ArrowUpRight className="w-3 h-3" /> +12%
          </div>
        </div>
        <div className={cn(
          "bg-white p-4 rounded-3xl border shadow-sm flex flex-col gap-1",
          lowStockCount > 0 ? "border-orange-200 bg-orange-50/30" : "border-slate-200"
        )}>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Low Stock alerts</p>
          <p className={cn("text-lg font-black", lowStockCount > 0 ? "text-orange-600" : "text-slate-900")}>
            {lowStockCount} Items
          </p>
          {lowStockCount > 0 && (
            <div className="flex items-center gap-1 text-[10px] text-orange-600 font-bold bg-orange-100 w-fit px-1.5 py-0.5 rounded-full mt-1">
              <AlertTriangle className="w-3 h-3" /> Action Required
            </div>
          )}
        </div>
      </div>

      {/* Search & Tabs */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search items, SKU, or category..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-red-500 transition-all outline-none"
          />
        </div>
        <button className="bg-white px-4 rounded-2xl border border-slate-200 text-slate-600">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 gap-3">
        {filteredProducts.map(product => (
          <motion.div 
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 active:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 relative border border-slate-100 overflow-hidden">
              {product.image ? <img src={product.image} className="w-full h-full object-cover" /> : <Package className="w-8 h-8" />}
              {product.stock_qty <= product.alert_qty && (
                <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-500 opacity-60" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <h3 className="font-bold text-slate-900 truncate uppercase tracking-tight text-sm">{product.name}</h3>
                <span className="text-xs font-black text-slate-900">{formatCurrency(product.price)}</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mb-1.5">{product.sku} • {product.category}</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (product.stock_qty / (product.alert_qty * 3)) * 100)}%` }}
                    className={cn(
                      "h-full rounded-full",
                      product.stock_qty <= product.alert_qty ? "bg-red-500" : "bg-emerald-500"
                    )}
                  />
                </div>
                <span className={cn(
                  "text-[10px] font-black uppercase whitespace-nowrap",
                  product.stock_qty <= product.alert_qty ? "text-red-600" : "text-slate-500"
                )}>
                  {product.stock_qty} in stock
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
          </motion.div>
        ))}
      </div>

      {/* Product Edit Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-sm rounded-[40px] p-6 shadow-2xl overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-slate-900">Edit Product</h3>
                <button onClick={() => setSelectedProduct(null)} className="p-2 bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-500" /></button>
              </div>
              
              <div className="space-y-4">
                <InputField label="Stock Quantity" type="number" value={selectedProduct.stock_qty} onChange={(v: string) => setSelectedProduct({...selectedProduct, stock_qty: Number(v)})} />
                <InputField label="Price (Retail)" type="number" value={selectedProduct.price} onChange={(v: string) => setSelectedProduct({...selectedProduct, price: Number(v)})} />
                <InputField label="Cost Price" type="number" value={selectedProduct.cost} onChange={(v: string) => setSelectedProduct({...selectedProduct, cost: Number(v)})} />
                
                <div className="flex gap-3 pt-6">
                  <button className="flex-1 py-4 font-bold text-red-600 bg-red-50 rounded-2xl flex items-center justify-center gap-2">
                    <Trash2 className="w-5 h-5" /> Delete
                  </button>
                  <button 
                    onClick={async () => {
                      await updateProduct(selectedProduct.id, selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2"
                  >
                    <Edit3 className="w-5 h-5" /> Save
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Product Modal */}
      <AddProductModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={addProduct} 
      />
    </div>
  );
}

function AddProductModal({ isOpen, onClose, onAdd }: any) {
  const [formData, setFormData] = useState({ 
    name: '', sku: '', category: 'Accessories', 
    price: '', cost: '', stock_qty: '', alert_qty: '5' 
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onAdd(formData);
    if (success) {
      onClose();
      setFormData({ name: '', sku: '', category: 'Accessories', price: '', cost: '', stock_qty: '', alert_qty: '5' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            exit={{ scale: 0.9, opacity: 0 }} 
            className="relative bg-white w-full max-w-sm rounded-[40px] p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Package className="w-6 h-6 text-red-600" />
              New Product
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <InputField label="Product Name" value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} placeholder="e.g. iPhone 13 Pro Case" required />
              <InputField label="SKU / Barcode" value={formData.sku} onChange={(v: string) => setFormData({...formData, sku: v})} placeholder="SCAN SKU" required />
              
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Price" type="number" value={formData.price} onChange={(v: string) => setFormData({...formData, price: v})} placeholder="0.00" required />
                <InputField label="Cost" type="number" value={formData.cost} onChange={(v: string) => setFormData({...formData, cost: v})} placeholder="0.00" required />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InputField label="Stock Qty" type="number" value={formData.stock_qty} onChange={(v: string) => setFormData({...formData, stock_qty: v})} placeholder="0" required />
                <InputField label="Alert Qty" type="number" value={formData.alert_qty} onChange={(v: string) => setFormData({...formData, alert_qty: v})} placeholder="5" required />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 py-4 font-bold text-slate-400">Cancel</button>
                <button type="submit" className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-100">Add Product</button>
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
        className="w-full px-4 py-3 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 transition-all outline-none text-sm font-medium"
      />
    </div>
  );
}
