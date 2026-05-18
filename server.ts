import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { Product, Transaction, DashboardStats, Customer, Supplier, PurchaseOrder, Expense, PurchaseReturn, SalesReturn } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  let products: Product[] = [
    { id: '1', name: 'Mobile Phone Case', sku: 'ACC-001', price: 15, cost: 8, category: 'Accessories', stock_qty: 45, alert_qty: 10 },
    { id: '2', name: 'USB-C Cable 1m', sku: 'CAB-001', price: 10, cost: 4, category: 'Cables', stock_qty: 5, alert_qty: 10 },
    { id: '3', name: 'Bluetooth Earbuds', sku: 'AUD-001', price: 50, cost: 25, category: 'Audio', stock_qty: 20, alert_qty: 5 },
    { id: '4', name: 'Power Bank 10k', sku: 'PWR-001', price: 35, cost: 18, category: 'Power', stock_qty: 12, alert_qty: 5 },
    { id: '5', name: 'Screen Protector', sku: 'ACC-002', price: 8, cost: 2, category: 'Accessories', stock_qty: 100, alert_qty: 20 },
  ];

  let transactions: Transaction[] = [];
  let customers: Customer[] = [
    { 
      id: 'walk-in', 
      name: 'Walk-in Customer', 
      phone: '000-000-0000', 
      balance: 0, 
      total_spent: 0, 
      createdAt: new Date().toISOString() 
    },
    { 
      id: 'c1', 
      name: 'John Doe', 
      phone: '123-456-7890', 
      email: 'john@example.com', 
      balance: 50.00, 
      total_spent: 1200.00, 
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() 
    },
  ];

  let suppliers: Supplier[] = [
    { id: 's1', name: 'Tech Master Dist', contact: 'Alice Smith', email: 'alice@techdist.com', address: '123 Tech Ave' },
    { id: 's2', name: 'Global Gadgets Co', contact: 'Bob Johnson', email: 'bob@global.com', address: '456 Gadget Blvd' },
  ];

  let purchases: PurchaseOrder[] = [
    {
      id: 'po1',
      po_no: 'PO-2023-001',
      supplierId: 's1',
      supplierName: 'Tech Master Dist',
      items: [
        { productId: '1', name: 'Mobile Phone Case', cost: 8, quantity: 50, total: 400 }
      ],
      total: 400,
      status: 'Received',
      payment_status: 'Paid',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  let expenses: Expense[] = [
    { id: 'e1', category: 'Rent', amount: 1200, description: 'Monthly Shop Rent', date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), payment_method: 'Bank Transfer' },
    { id: 'e2', category: 'Utilities', amount: 150, description: 'Electricity Bill', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), payment_method: 'Cash' },
  ];

  let purchaseReturns: PurchaseReturn[] = [];
  let salesReturns: SalesReturn[] = [];

  // API Routes
  app.get('/api/products', (req, res) => res.json(products));
  app.get('/api/customers', (req, res) => res.json(customers));
  app.get('/api/suppliers', (req, res) => res.json(suppliers));
  app.get('/api/transactions', (req, res) => res.json(transactions));
  app.get('/api/purchases', (req, res) => res.json(purchases));
  app.get('/api/expenses', (req, res) => res.json(expenses));
  app.get('/api/returns/purchases', (req, res) => res.json(purchaseReturns));
  app.get('/api/returns/sales', (req, res) => res.json(salesReturns));

  app.post('/api/products', (req, res) => {
    const product = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      stock_qty: Number(req.body.stock_qty),
      price: Number(req.body.price),
      cost: Number(req.body.cost),
      alert_qty: Number(req.body.alert_qty || 5)
    };
    products.push(product);
    res.status(201).json(product);
  });

  app.patch('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...req.body };
      res.json(products[index]);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });

  app.post('/api/customers', (req, res) => {
    const { name, phone, email, address } = req.body;
    const newCustomer: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      phone,
      email,
      address,
      balance: 0,
      total_spent: 0,
      createdAt: new Date().toISOString()
    };
    customers.push(newCustomer);
    res.status(201).json(newCustomer);
  });

  app.post('/api/purchases', (req, res) => {
    const purchase: PurchaseOrder = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      po_no: `PO-${Date.now().toString().slice(-6)}`
    };
    purchases.push(purchase);
    
    // Update inventory if received
    if (purchase.status === 'Received') {
      purchase.items.forEach(item => {
        const prod = products.find(p => p.id === item.productId);
        if (prod) prod.stock_qty += item.quantity;
      });
    }
    res.status(201).json(purchase);
  });

  app.post('/api/expenses', (req, res) => {
    const expense: Expense = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
    expenses.push(expense);
    res.status(201).json(expense);
  });

  app.post('/api/returns/purchases', (req, res) => {
    const ret: PurchaseReturn = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      return_no: `PR-${Date.now().toString().slice(-6)}`
    };
    purchaseReturns.push(ret);
    // Update inventory
    ret.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) prod.stock_qty -= item.quantity;
    });
    res.status(201).json(ret);
  });

  app.post('/api/returns/sales', (req, res) => {
    const ret: SalesReturn = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      return_no: `SR-${Date.now().toString().slice(-6)}`
    };
    salesReturns.push(ret);
    // Update inventory
    ret.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) prod.stock_qty += item.quantity;
    });
    res.status(201).json(ret);
  });

  app.get('/api/dashboard/summary', (req, res) => {
    const totalSales = transactions.reduce((sum, t) => sum + t.total, 0);
    const totalPurchases = purchases.reduce((sum, p) => sum + p.total, 0);
    const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
    const lowStockItems = products.filter(p => p.stock_qty <= p.alert_qty);
    
    const stats: DashboardStats = {
      totalSales,
      totalPurchases,
      totalIncome: totalSales - totalPurchases - totalExpense, // Simple calc
      totalExpense,
      customersCount: customers.length,
      suppliersCount: suppliers.length,
      lowStockItems,
    };
    res.json(stats);
  });

  app.post('/api/pos/checkout', (req, res) => {
    const { customerId, items, payment_method, discount, tax } = req.body;
    
    const subtotal = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    const total = subtotal + tax - discount;
    
    const invoice_no = `INV-${Date.now().toString().slice(-6)}`;
    const customer = customers.find(c => c.id === customerId) || customers[0];

    const transaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      invoice_no,
      customerId: customer.id,
      customerName: customer.name,
      items,
      subtotal,
      tax,
      discount,
      total,
      payment_method,
      timestamp: new Date().toISOString(),
      status: 'Paid'
    };

    // Update Inventory
    items.forEach((item: any) => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        product.stock_qty -= item.quantity;
      }
    });

    // Update Customer stats
    const cust = customers.find(c => c.id === customerId);
    if (cust) {
      cust.total_spent += total;
      cust.last_visit = transaction.timestamp;
    }

    transactions.push(transaction);
    res.json({ success: true, transaction });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`POSpro server running on http://localhost:${PORT}`);
  });
}

startServer();
