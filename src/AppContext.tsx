import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, SaleItem, Transaction, Customer, User, PurchaseOrder, Expense, PurchaseReturn, SalesReturn, Supplier } from './types';

interface AppContextType {
  user: User | null;
  products: Product[];
  customers: Customer[];
  suppliers: Supplier[];
  transactions: Transaction[];
  purchases: PurchaseOrder[];
  expenses: Expense[];
  purchaseReturns: PurchaseReturn[];
  salesReturns: SalesReturn[];
  cart: SaleItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  checkout: (paymentMethod: string, customerId?: string) => Promise<boolean>;
  refreshProducts: () => void;
  refreshCustomers: () => void;
  refreshTransactions: () => void;
  addCustomer: (customer: Partial<Customer>) => Promise<Customer | null>;
  addProduct: (product: Partial<Product>) => Promise<boolean>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<boolean>;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  addPurchase: (purchase: Partial<PurchaseOrder>) => Promise<boolean>;
  addExpense: (expense: Partial<Expense>) => Promise<boolean>;
  addPurchaseReturn: (ret: Partial<PurchaseReturn>) => Promise<boolean>;
  addSalesReturn: (ret: Partial<SalesReturn>) => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('pos_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [purchases, setPurchases] = useState<PurchaseOrder[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [purchaseReturns, setPurchaseReturns] = useState<PurchaseReturn[]>([]);
  const [salesReturns, setSalesReturns] = useState<SalesReturn[]>([]);
  const [cart, setCart] = useState<SaleItem[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await fetch('/api/customers');
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.error('Failed to fetch customers', err);
    }
  };

  const fetchSuppliers = async () => {
    try {
      const res = await fetch('/api/suppliers');
      const data = await res.json();
      setSuppliers(data);
    } catch (err) {
      console.error('Failed to fetch suppliers', err);
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await fetch('/api/transactions');
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      console.error('Failed to fetch transactions', err);
    }
  };

  const fetchPurchases = async () => {
    try {
      const res = await fetch('/api/purchases');
      const data = await res.json();
      setPurchases(data);
    } catch (err) {
      console.error('Failed to fetch purchases', err);
    }
  };

  const fetchExpenses = async () => {
    try {
      const res = await fetch('/api/expenses');
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      console.error('Failed to fetch expenses', err);
    }
  };

  const fetchReturns = async () => {
    try {
      const resP = await fetch('/api/returns/purchases');
      const dataP = await resP.json();
      setPurchaseReturns(dataP);

      const resS = await fetch('/api/returns/sales');
      const dataS = await resS.json();
      setSalesReturns(dataS);
    } catch (err) {
      console.error('Failed to fetch returns', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCustomers();
    fetchSuppliers();
    fetchTransactions();
    fetchPurchases();
    fetchExpenses();
    fetchReturns();
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item
        );
      }
      return [...prev, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        total: product.price
      }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty, total: newQty * item.price };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const addCustomer = async (customerData: Partial<Customer>): Promise<Customer | null> => {
    try {
      const res = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customerData)
      });
      if (res.ok) {
        const newCustomer = await res.json();
        setCustomers(prev => [...prev, newCustomer]);
        return newCustomer;
      }
    } catch (err) {
      console.error('Failed to add customer', err);
    }
    return null;
  };

  const addProduct = async (productData: Partial<Product>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (res.ok) {
        fetchProducts();
        return true;
      }
    } catch (err) {
      console.error('Failed to add product', err);
    }
    return false;
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        fetchProducts();
        return true;
      }
    } catch (err) {
      console.error('Failed to update product', err);
    }
    return false;
  };

  const checkout = async (paymentMethod: string, customerId: string = 'walk-in') => {
    try {
      const res = await fetch('/api/pos/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId,
          items: cart,
          payment_method: paymentMethod,
          discount: 0,
          tax: 0
        })
      });
      if (res.ok) {
        clearCart();
        fetchProducts();
        fetchCustomers();
        fetchTransactions();
        return true;
      }
    } catch (err) {
      console.error('Checkout failed', err);
    }
    return false;
  };

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Simulated login logic
    if (email && pass) {
      const isStaff = email.toLowerCase().includes('staff');
      const mockUser: User = {
        id: isStaff ? '2' : '1',
        name: isStaff ? 'Staff Member' : 'Admin User',
        email: email,
        role: isStaff ? 'staff' : 'admin',
        businessName: 'Golden Style Store'
      };
      setUser(mockUser);
      localStorage.setItem('pos_user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pos_user');
  };

  const addPurchase = async (purchaseData: Partial<PurchaseOrder>) => {
    try {
      const res = await fetch('/api/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(purchaseData)
      });
      if (res.ok) {
        fetchPurchases();
        fetchProducts();
        return true;
      }
    } catch (err) {
      console.error('Failed to add purchase', err);
    }
    return false;
  };

  const addExpense = async (expenseData: Partial<Expense>) => {
    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData)
      });
      if (res.ok) {
        fetchExpenses();
        return true;
      }
    } catch (err) {
      console.error('Failed to add expense', err);
    }
    return false;
  };

  const addPurchaseReturn = async (returnData: Partial<PurchaseReturn>) => {
    try {
      const res = await fetch('/api/returns/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(returnData)
      });
      if (res.ok) {
        fetchReturns();
        fetchProducts();
        return true;
      }
    } catch (err) {
      console.error('Failed to add purchase return', err);
    }
    return false;
  };

  const addSalesReturn = async (returnData: Partial<SalesReturn>) => {
    try {
      const res = await fetch('/api/returns/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(returnData)
      });
      if (res.ok) {
        fetchReturns();
        fetchProducts();
        fetchTransactions();
        return true;
      }
    } catch (err) {
      console.error('Failed to add sales return', err);
    }
    return false;
  };

  return (
    <AppContext.Provider value={{
      user,
      products,
      customers,
      suppliers,
      transactions,
      purchases,
      expenses,
      purchaseReturns,
      salesReturns,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      checkout,
      refreshProducts: fetchProducts,
      refreshCustomers: fetchCustomers,
      refreshTransactions: fetchTransactions,
      addCustomer,
      addProduct,
      updateProduct,
      login,
      logout,
      addPurchase,
      addExpense,
      addPurchaseReturn,
      addSalesReturn
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
