import React, { useState, ReactNode, ReactElement, cloneElement, FormEvent, FC, useEffect } from 'react';
import { 
  Search, Camera, Plus, Minus, Trash2, CreditCard, 
  Wallet, Banknote, X, ChevronUp, ShoppingCart, 
  UserPlus, User, ChevronDown, Check, QrCode
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';
import { formatCurrency, cn } from '../lib/utils';
import { Product, Customer } from '../types';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function POS() {
  const { 
    products, 
    customers, 
    cart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    checkout, 
    addCustomer 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const [isSelectedCustomerOpen, setIsSelectedCustomerOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  
  const initialCustomer = customers.length > 0 
    ? customers[0] 
    : { id: 'walk-in', name: 'Walk-in Customer', balance: 0, total_spent: 0, phone: '000', createdAt: '' } as Customer;
    
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(initialCustomer);

  // Add Customer Form State
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '' });

  const filteredProducts: Product[] = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);

  const handleCheckout = async (method: string) => {
    const success = await checkout(method, selectedCustomer.id);
    if (success) {
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
      alert(`Receipt printed! Payment via ${method} for ${selectedCustomer.name}`);
    }
  };

  const handleAddCustomer = async (e: FormEvent) => {
    e.preventDefault();
    const added = await addCustomer(newCustomer);
    if (added) {
      setSelectedCustomer(added);
      setIsAddCustomerOpen(false);
      setNewCustomer({ name: '', phone: '', email: '' });
    }
  };

  const onScanSuccess = (decodedText: string) => {
    const product = products.find(p => p.sku === decodedText);
    if (product) {
      addToCart(product);
      setIsScannerOpen(false);
    } else {
      setSearchTerm(decodedText);
      setIsScannerOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header Context & Search */}
      <div className="bg-white border-b border-slate-200">
        {/* Customer Selector */}
        <div className="px-4 py-2 border-b border-slate-50 flex items-center justify-between">
          <div className="relative">
            <button 
              onClick={() => setIsSelectedCustomerOpen(!isSelectedCustomerOpen)}
              className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 hover:border-red-200 transition-colors"
            >
              <User className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-bold text-slate-700">{selectedCustomer?.name || 'Walk-in Customer'}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            <AnimatePresence>
              {isSelectedCustomerOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2 max-h-64 overflow-y-auto">
                    {customers.map(c => (
                      <button 
                        key={c.id}
                        onClick={() => {
                          setSelectedCustomer(c);
                          setIsSelectedCustomerOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-800 truncate">{c.name}</p>
                          <p className="text-[10px] text-slate-400">{c.phone}</p>
                        </div>
                        {selectedCustomer?.id === c.id && <Check className="w-4 h-4 text-red-600 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={() => setIsAddCustomerOpen(true)}
            className="flex items-center gap-1.5 text-red-600 font-bold text-xs bg-red-50 px-3 py-1.5 rounded-full"
          >
            <UserPlus className="w-4 h-4" />
            Add New
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search products or scan SKU..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-red-500 transition-all outline-none"
              />
            </div>
            <button 
              onClick={() => setIsScannerOpen(true)}
              className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 active:bg-red-50 active:text-red-600 transition-colors"
            >
              <Camera className="w-5 h-5 text-slate-600" />
            </button>
          </div>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
            {['All', 'Accessories', 'Audio', 'Power', 'Cables'].map(cat => (
              <button key={cat} className="whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3 pb-32">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAdd={() => addToCart(product)} 
            disabled={product.stock_qty <= 0}
          />
        ))}
      </div>

      {/* Persistent Bottom Cart Sheet */}
      <BottomCartSheet 
        isOpen={isCartOpen}
        onToggle={() => setIsCartOpen(!isCartOpen)}
        cart={cart}
        subtotal={subtotal}
        onUpdateQty={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsCheckoutOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Checkout</h3>
                  <p className="text-xs text-slate-500">Billing to: {selectedCustomer.name}</p>
                </div>
                <button onClick={() => setIsCheckoutOpen(false)} className="p-2 bg-slate-100 rounded-full">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-xl text-center">
                  <p className="text-slate-500 text-sm font-medium">Total Amount Due</p>
                  <p className="text-3xl font-black text-slate-900 mt-1">{formatCurrency(subtotal)}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <PaymentOption icon={<Banknote />} label="Cash" onClick={() => handleCheckout('Cash')} color="text-green-600 bg-green-50" />
                  <PaymentOption icon={<CreditCard />} label="Card" onClick={() => handleCheckout('Card')} color="text-blue-600 bg-blue-50" />
                  <PaymentOption icon={<Wallet />} label="Mobile" onClick={() => handleCheckout('Mobile')} color="text-purple-600 bg-purple-50" />
                  <PaymentOption icon={<Plus />} label="Split" onClick={() => handleCheckout('Split')} color="text-slate-600 bg-slate-50" />
                </div>

                <button 
                  onClick={() => handleCheckout('Cash')}
                  className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-red-200 flex items-center justify-center gap-2"
                >
                  Confirm & Print Receipt
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Customer Modal */}
      <AnimatePresence>
        {isAddCustomerOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsAddCustomerOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 overflow-hidden"
            >
              <h3 className="text-lg font-black text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-red-600" />
                New Customer
              </h3>

              <form onSubmit={handleAddCustomer} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={newCustomer.name}
                    onChange={e => setNewCustomer({...newCustomer, name: e.target.value})}
                    placeholder="e.g. Ali Ahmed"
                    className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-transparent focus:border-red-500 focus:bg-white transition-all outline-none text-sm font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    value={newCustomer.phone}
                    onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})}
                    placeholder="e.g. +252 61..."
                    className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-transparent focus:border-red-500 focus:bg-white transition-all outline-none text-sm font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Email (Optional)</label>
                  <input 
                    type="email" 
                    value={newCustomer.email}
                    onChange={e => setNewCustomer({...newCustomer, email: e.target.value})}
                    placeholder="customer@email.com"
                    className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-transparent focus:border-red-500 focus:bg-white transition-all outline-none text-sm font-medium"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setIsAddCustomerOpen(false)}
                    className="flex-1 py-3 font-bold text-slate-400 hover:text-slate-600"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold shadow-lg shadow-red-100"
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ScannerModal 
        isOpen={isScannerOpen} 
        onClose={() => setIsScannerOpen(false)} 
        onScan={onScanSuccess} 
      />
    </div>
  );
}

function ScannerModal({ isOpen, onClose, onScan }: { isOpen: boolean, onClose: () => void, onScan: (text: string) => void }) {
  useEffect(() => {
    let scanner: any = null;
    if (isOpen) {
      scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: { width: 250, height: 250 } }, false);
      scanner.render(onScan, (err: any) => {});
    }
    return () => {
      if (scanner) {
        scanner.clear().catch((error: any) => console.error("Failed to clear scanner", error));
      }
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            exit={{ scale: 0.9, opacity: 0 }} 
            className="relative w-full max-w-sm bg-white rounded-[40px] p-6 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <QrCode className="w-6 h-6 text-red-600" />
                Barcode Scanner
              </h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden relative border-4 border-slate-50">
              <div id="reader"></div>
              <div className="absolute inset-0 border-[40px] border-slate-900/40 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-red-500 rounded-2xl animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.3)]"></div>
            </div>
            
            <p className="text-center text-[10px] uppercase font-black tracking-widest text-slate-400 mt-6">Position barcode within the frame</p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const ProductCard: FC<{ 
  product: Product, 
  onAdd: () => void, 
  disabled?: boolean 
}> = ({ 
  product, 
  onAdd, 
  disabled 
}) => {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onAdd}
      disabled={disabled}
      className={cn(
        "bg-white rounded-2xl p-3 border border-slate-200 shadow-sm text-left flex flex-col gap-2 relative transition-all",
        disabled ? "opacity-50 grayscale pointer-events-none" : "hover:border-red-200 active:border-red-500"
      )}
    >
      <div className="h-28 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
        {product.image ? <img src={product.image} className="w-full h-full object-cover" /> : <ShoppingCart className="w-8 h-8 text-slate-300" />}
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <p className="text-xs font-bold text-slate-900 truncate uppercase tracking-tight">{product.name}</p>
        <p className="text-[10px] text-slate-400 font-medium">Stock: {product.stock_qty}</p>
        <div className="mt-auto flex items-center justify-between">
          <p className="text-sm font-black text-red-600">{formatCurrency(product.price)}</p>
          <div className="w-7 h-7 bg-red-600 rounded-lg flex items-center justify-center text-white">
            <Plus className="w-4 h-4" />
          </div>
        </div>
      </div>
      {product.stock_qty <= product.alert_qty && !disabled && (
        <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
      )}
    </motion.button>
  );
};

function PaymentOption({ icon, label, onClick, color }: { icon: ReactElement, label: string, onClick: () => void, color: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn("flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border border-transparent transition-all hover:scale-105 active:scale-95", color)}
    >
      {cloneElement(icon, { className: "w-6 h-6" } as any)}
      <span className="text-xs font-bold">{label}</span>
    </button>
  );
}

function BottomCartSheet({ isOpen, onToggle, cart, subtotal, onUpdateQty, onRemove, onCheckout }: any) {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/20 z-[60]" onClick={onToggle} />}
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? '75%' : '72px' }}
        className="fixed bottom-16 left-0 right-0 bg-white border-t border-slate-200 z-[70] flex flex-col shadow-[0_-8px_30px_rgb(0,0,0,0.08)] rounded-t-[32px]"
      >
        {/* Handle / Peek Bar */}
        <div 
          onClick={onToggle}
          className="h-[72px] shrink-0 flex items-center justify-between px-6 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{cart.length} Products</p>
              <p className="text-[10px] font-medium text-slate-400">Tap to expand</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-slate-400 lowercase">Total:</p>
            <p className="text-lg font-black text-slate-900">{formatCurrency(subtotal)}</p>
          </div>
          <motion.div 
            animate={{ rotate: isOpen ? 180 : 0 }}
            className="ml-2"
          >
            <ChevronUp className="w-5 h-5 text-slate-400" />
          </motion.div>
        </div>

        {/* Expanded Content */}
        <div className="flex-1 overflow-y-auto px-6 py-2 space-y-4">
          {cart.length > 0 ? cart.map((item: any) => (
            <div key={item.productId} className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
              <div className="w-12 h-12 bg-slate-100 rounded-xl shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate">{item.name}</p>
                <p className="text-xs font-bold text-red-600">{formatCurrency(item.price)}</p>
              </div>
              <div className="flex items-center bg-slate-50 rounded-xl p-1 gap-3">
                <button 
                  onClick={() => onUpdateQty(item.productId, -1)}
                  className="w-7 h-7 flex items-center justify-center bg-white rounded-lg border border-slate-200 shadow-sm"
                >
                  <Minus className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQty(item.productId, 1)}
                  className="w-7 h-7 flex items-center justify-center bg-white rounded-lg border border-slate-200 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-slate-600" />
                </button>
              </div>
              <button onClick={() => onRemove(item.productId)} className="text-slate-300 hover:text-red-500">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          )) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2 opacity-50">
              <ShoppingCart className="w-12 h-12" />
              <p className="text-sm font-medium">Cart is empty</p>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        {cart.length > 0 && (
          <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-3">
            <div className="flex justify-between items-center text-slate-500 text-sm">
              <span>Subtotal</span>
              <span className="font-bold text-slate-800">{formatCurrency(subtotal)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-red-100 flex items-center justify-center gap-2"
            >
              Checkout & Pay
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}
