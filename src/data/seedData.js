import { generateId } from '../lib/utils'

export function initSeedData(store) {
  // Only seed on first load
  if (localStorage.getItem('ioms_seeded')) return
  
  const now = new Date()
  const daysAgo = (d) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString()
  const hoursAgo = (h) => new Date(now.getTime() - h * 60 * 60 * 1000).toISOString()

  // ─── Users ───
  const users = [
    { id: generateId(), name: 'Admin User', email: 'admin@demo.com', password: 'demo123', role: 'admin', createdAt: daysAgo(30) },
    { id: generateId(), name: 'Store Manager', email: 'manager@demo.com', password: 'demo123', role: 'manager', createdAt: daysAgo(20) },
  ]

  // ─── Categories ───
  const categories = [
    { id: 'cat-1', name: 'Electronics', createdAt: daysAgo(15) },
    { id: 'cat-2', name: 'Grocery', createdAt: daysAgo(14) },
    { id: 'cat-3', name: 'Clothing', createdAt: daysAgo(13) },
    { id: 'cat-4', name: 'Furniture', createdAt: daysAgo(12) },
    { id: 'cat-5', name: 'Books', createdAt: daysAgo(11) },
  ]

  // ─── Products ───
  const products = [
    { id: 'prod-1', name: 'iPhone 13', category: 'Electronics', price: 999, stock: 3, threshold: 5, createdAt: daysAgo(10) },
    { id: 'prod-2', name: 'Samsung 4K TV', category: 'Electronics', price: 799, stock: 8, threshold: 3, createdAt: daysAgo(10) },
    { id: 'prod-3', name: 'Classic T-Shirt', category: 'Clothing', price: 29, stock: 20, threshold: 10, createdAt: daysAgo(9) },
    { id: 'prod-4', name: 'Slim Fit Jeans', category: 'Clothing', price: 59, stock: 15, threshold: 5, createdAt: daysAgo(9) },
    { id: 'prod-5', name: 'Premium Rice 5kg', category: 'Grocery', price: 12, stock: 2, threshold: 10, createdAt: daysAgo(8) },
    { id: 'prod-6', name: 'Fresh Milk 1L', category: 'Grocery', price: 3, stock: 0, threshold: 20, createdAt: daysAgo(8) },
    { id: 'prod-7', name: 'Ergonomic Chair', category: 'Furniture', price: 249, stock: 6, threshold: 2, createdAt: daysAgo(7) },
    { id: 'prod-8', name: 'Python Mastery Book', category: 'Books', price: 45, stock: 11, threshold: 5, createdAt: daysAgo(7) },
  ]

  // ─── Orders ───
  const orders = [
    {
      id: 'ord-1', orderNumber: 'ORD-1001', customerName: 'John Doe',
      items: [{ productId: 'prod-1', productName: 'iPhone 13', quantity: 1, price: 999 }],
      total: 999, status: 'Delivered', createdAt: daysAgo(6),
    },
    {
      id: 'ord-2', orderNumber: 'ORD-1002', customerName: 'Jane Smith',
      items: [{ productId: 'prod-2', productName: 'Samsung 4K TV', quantity: 1, price: 799 }],
      total: 799, status: 'Shipped', createdAt: daysAgo(5),
    },
    {
      id: 'ord-3', orderNumber: 'ORD-1003', customerName: 'Alice Johnson',
      items: [
        { productId: 'prod-3', productName: 'Classic T-Shirt', quantity: 3, price: 29 },
        { productId: 'prod-4', productName: 'Slim Fit Jeans', quantity: 1, price: 59 },
      ],
      total: 146, status: 'Confirmed', createdAt: daysAgo(3),
    },
    {
      id: 'ord-4', orderNumber: 'ORD-1004', customerName: 'Bob Williams',
      items: [{ productId: 'prod-7', productName: 'Ergonomic Chair', quantity: 2, price: 249 }],
      total: 498, status: 'Pending', createdAt: daysAgo(2),
    },
    {
      id: 'ord-5', orderNumber: 'ORD-1005', customerName: 'Charlie Brown',
      items: [{ productId: 'prod-8', productName: 'Python Mastery Book', quantity: 4, price: 45 }],
      total: 180, status: 'Pending', createdAt: daysAgo(1),
    },
    {
      id: 'ord-6', orderNumber: 'ORD-1006', customerName: 'Diana Ross',
      items: [{ productId: 'prod-5', productName: 'Premium Rice 5kg', quantity: 5, price: 12 }],
      total: 60, status: 'Cancelled', createdAt: daysAgo(1),
    },
  ]

  // ─── Restock Queue ───
  const restockQueue = [
    { id: 'rst-1', productId: 'prod-1', productName: 'iPhone 13', category: 'Electronics', currentStock: 3, threshold: 5, priority: 'Medium', addedAt: daysAgo(5) },
    { id: 'rst-2', productId: 'prod-5', productName: 'Premium Rice 5kg', category: 'Grocery', currentStock: 2, threshold: 10, priority: 'Medium', addedAt: daysAgo(4) },
    { id: 'rst-3', productId: 'prod-6', productName: 'Fresh Milk 1L', category: 'Grocery', currentStock: 0, threshold: 20, priority: 'High', addedAt: daysAgo(3) },
  ]

  // ─── Activity Log ───
  const activityLog = [
    { id: generateId(), message: 'System initialized with seed data', type: 'general', timestamp: daysAgo(7) },
    { id: generateId(), message: 'Order ORD-1001 created for John Doe', type: 'order_created', timestamp: daysAgo(6) },
    { id: generateId(), message: 'Order ORD-1002 created for Jane Smith', type: 'order_created', timestamp: daysAgo(5) },
    { id: generateId(), message: 'Order ORD-1001 delivered', type: 'order_updated', timestamp: daysAgo(5) },
    { id: generateId(), message: 'iPhone 13 stock below threshold — added to restock queue', type: 'restock_added', timestamp: daysAgo(5) },
    { id: generateId(), message: 'Order ORD-1003 created for Alice Johnson', type: 'order_created', timestamp: daysAgo(3) },
    { id: generateId(), message: 'Fresh Milk 1L is out of stock', type: 'stock_updated', timestamp: daysAgo(3) },
    { id: generateId(), message: 'Order ORD-1004 created for Bob Williams', type: 'order_created', timestamp: daysAgo(2) },
    { id: generateId(), message: 'Order ORD-1005 created for Charlie Brown', type: 'order_created', timestamp: daysAgo(1) },
    { id: generateId(), message: 'Order ORD-1006 cancelled for Diana Ross', type: 'order_updated', timestamp: hoursAgo(6) },
  ]

  store.setInitialData({ users, categories, products, orders, restockQueue, activityLog })
  localStorage.setItem('ioms_seeded', 'true')
}
