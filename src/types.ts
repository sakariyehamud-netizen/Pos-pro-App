export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  avatar?: string;
  businessName: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  address: string;
}

export interface PurchaseOrder {
  id: string;
  po_no: string;
  supplierId: string;
  supplierName: string;
  items: {
    productId: string;
    name: string;
    cost: number;
    quantity: number;
    total: number;
  }[];
  total: number;
  status: 'Pending' | 'Received' | 'Cancelled';
  payment_status: 'Paid' | 'Unpaid';
  timestamp: string;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  description: string;
  date: string;
  payment_method: string;
}

export interface PurchaseReturn {
  id: string;
  return_no: string;
  purchaseOrderId: string;
  supplierName: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    reason: string;
    refundAmount: number;
  }[];
  totalRefund: number;
  timestamp: string;
  status: 'Completed';
}

export interface SalesReturn {
  id: string;
  return_no: string;
  transactionId: string;
  customerName: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    reason: string;
    refundAmount: number;
  }[];
  totalRefund: number;
  timestamp: string;
  status: 'Completed';
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  cost: number;
  category: string;
  stock_qty: number;
  alert_qty: number;
  image?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  balance: number;
  total_spent: number;
  last_visit?: string;
  createdAt: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Transaction {
  id: string;
  invoice_no: string;
  customerId: string;
  customerName: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  payment_method: 'Cash' | 'Card' | 'Mobile' | 'Split';
  timestamp: string;
  status: 'Paid' | 'Due' | 'Partial';
}

export interface DashboardStats {
  totalSales: number;
  totalPurchases: number;
  totalIncome: number;
  totalExpense: number;
  customersCount: number;
  suppliersCount: number;
  lowStockItems: Product[];
}
