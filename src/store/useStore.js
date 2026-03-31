import { useState, useEffect, useCallback } from 'react'
import { generateId, generateOrderNumber, getStockStatus, getRestockPriority } from '../lib/utils'

const STORAGE_KEYS = {
  users: 'ioms_users',
  session: 'ioms_session',
  categories: 'ioms_categories',
  products: 'ioms_products',
  orders: 'ioms_orders',
  restock: 'ioms_restock',
  activity: 'ioms_activity',
}

function loadFromStorage(key, fallback = []) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error('Failed to save to localStorage:', e)
  }
}

export function useStore() {
  const [users, setUsers] = useState(() => loadFromStorage(STORAGE_KEYS.users))
  const [session, setSession] = useState(() => loadFromStorage(STORAGE_KEYS.session, null))
  const [categories, setCategories] = useState(() => loadFromStorage(STORAGE_KEYS.categories))
  const [products, setProducts] = useState(() => loadFromStorage(STORAGE_KEYS.products))
  const [orders, setOrders] = useState(() => loadFromStorage(STORAGE_KEYS.orders))
  const [restockQueue, setRestockQueue] = useState(() => loadFromStorage(STORAGE_KEYS.restock))
  const [activityLog, setActivityLog] = useState(() => loadFromStorage(STORAGE_KEYS.activity))

  // Persist to localStorage on state change
  useEffect(() => { saveToStorage(STORAGE_KEYS.users, users) }, [users])
  useEffect(() => { saveToStorage(STORAGE_KEYS.session, session) }, [session])
  useEffect(() => { saveToStorage(STORAGE_KEYS.categories, categories) }, [categories])
  useEffect(() => { saveToStorage(STORAGE_KEYS.products, products) }, [products])
  useEffect(() => { saveToStorage(STORAGE_KEYS.orders, orders) }, [orders])
  useEffect(() => { saveToStorage(STORAGE_KEYS.restock, restockQueue) }, [restockQueue])
  useEffect(() => { saveToStorage(STORAGE_KEYS.activity, activityLog) }, [activityLog])

  // ─── Auth Actions ─────────────────────────────────────
  const login = useCallback((email, password) => {
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) return { success: false, error: 'Invalid email or password' }
    const s = { id: user.id, name: user.name, email: user.email, role: user.role }
    setSession(s)
    return { success: true }
  }, [users])

  const signup = useCallback((name, email, password) => {
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Email already exists' }
    }
    const newUser = { id: generateId(), name, email, password, role: 'manager', createdAt: new Date().toISOString() }
    setUsers(prev => [...prev, newUser])
    const s = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    setSession(s)
    return { success: true }
  }, [users])

  const logout = useCallback(() => {
    setSession(null)
  }, [])

  // ─── Password Reset (simulated OTP) ─────────────────
  const sendOtp = useCallback((email) => {
    const user = users.find(u => u.email === email)
    if (!user) return { success: false, error: 'No account found with this email' }
    const otp = String(Math.floor(100000 + Math.random() * 900000))
    const otpData = { email, otp, expiresAt: Date.now() + 5 * 60 * 1000 }
    saveToStorage('ioms_otp', otpData)
    return { success: true, otp }
  }, [users])

  const verifyOtp = useCallback((email, otp) => {
    const otpData = loadFromStorage('ioms_otp', null)
    if (!otpData || otpData.email !== email) {
      return { success: false, error: 'Invalid OTP request' }
    }
    if (Date.now() > otpData.expiresAt) {
      return { success: false, error: 'OTP has expired' }
    }
    if (otpData.otp !== otp) {
      return { success: false, error: 'Invalid OTP' }
    }
    return { success: true }
  }, [])

  const resetPassword = useCallback((email, newPassword) => {
    setUsers(prev => prev.map(u => u.email === email ? { ...u, password: newPassword } : u))
    localStorage.removeItem('ioms_otp')
    return { success: true }
  }, [])

  // ─── Category Actions ─────────────────────────────────
  const addCategory = useCallback((data) => {
    const newCat = { id: generateId(), ...data, createdAt: new Date().toISOString() }
    setCategories(prev => [...prev, newCat])
    logActivity(`Category "${data.name}" added`, 'product_added')
    return newCat
  }, [])

  const deleteCategory = useCallback((id) => {
    setCategories(prev => prev.filter(c => c.id !== id))
    logActivity('Category deleted', 'product_added')
  }, [])

  // ─── Product Actions ──────────────────────────────────
  const addProduct = useCallback((data) => {
    const newProduct = { id: generateId(), ...data, createdAt: new Date().toISOString() }
    setProducts(prev => [...prev, newProduct])
    logActivity(`Product "${data.name}" added`, 'product_added')
    checkRestockThreshold(newProduct)
    return newProduct
  }, [])

  const updateProduct = useCallback((id, data) => {
    setProducts(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...data } : p)
      const product = updated.find(p => p.id === id)
      if (product) checkRestockThreshold(product)
      return updated
    })
    logActivity(`Product "${data.name || ''}" updated`, 'stock_updated')
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
    setRestockQueue(prev => prev.filter(r => r.productId !== id))
    logActivity('Product deleted', 'stock_updated')
  }, [])

  // ─── Order Actions ────────────────────────────────────
  const addOrder = useCallback((data) => {
    const orderNumber = generateOrderNumber(orders.length)
    const newOrder = {
      id: generateId(),
      orderNumber,
      ...data,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    }

    // Deduct stock
    setProducts(prev => {
      const updated = prev.map(p => {
        const item = data.items.find(i => i.productId === p.id)
        if (item) {
          const newStock = Math.max(0, p.stock - item.quantity)
          return { ...p, stock: newStock }
        }
        return p
      })
      // Check restock thresholds for affected products
      updated.forEach(p => {
        const item = data.items.find(i => i.productId === p.id)
        if (item) checkRestockThreshold(p)
      })
      return updated
    })

    setOrders(prev => [...prev, newOrder])
    logActivity(`Order ${orderNumber} created for ${data.customerName}`, 'order_created')
    return newOrder
  }, [orders.length])

  const updateOrderStatus = useCallback((id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    const order = orders.find(o => o.id === id)
    logActivity(`Order ${order?.orderNumber || ''} status updated to ${status}`, 'order_updated')
  }, [orders])

  const cancelOrder = useCallback((id) => {
    const order = orders.find(o => o.id === id)
    if (!order) return

    // Restore stock
    setProducts(prev => {
      const updated = prev.map(p => {
        const item = order.items.find(i => i.productId === p.id)
        if (item) {
          return { ...p, stock: p.stock + item.quantity }
        }
        return p
      })
      return updated
    })

    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Cancelled' } : o))
    logActivity(`Order ${order.orderNumber} cancelled`, 'order_updated')
  }, [orders])

  // ─── Restock Actions ──────────────────────────────────
  const checkRestockThreshold = (product) => {
    if (product.stock < product.threshold) {
      setRestockQueue(prev => {
        if (prev.find(r => r.productId === product.id)) return prev
        return [...prev, {
          id: generateId(),
          productId: product.id,
          productName: product.name,
          category: product.category,
          currentStock: product.stock,
          threshold: product.threshold,
          priority: getRestockPriority(product.stock, product.threshold),
          addedAt: new Date().toISOString(),
        }]
      })
    } else {
      setRestockQueue(prev => prev.filter(r => r.productId !== product.id))
    }
  }

  const restockProduct = useCallback((productId, qty) => {
    setProducts(prev => {
      const updated = prev.map(p => {
        if (p.id === productId) {
          const newStock = p.stock + qty
          return { ...p, stock: newStock }
        }
        return p
      })
      const product = updated.find(p => p.id === productId)
      if (product && product.stock >= product.threshold) {
        setRestockQueue(prev => prev.filter(r => r.productId !== productId))
      } else if (product) {
        setRestockQueue(prev => prev.map(r =>
          r.productId === productId ? { ...r, currentStock: product.stock, priority: getRestockPriority(product.stock, product.threshold) } : r
        ))
      }
      return updated
    })
    logActivity(`Restocked product (ID: ${productId}) with ${qty} units`, 'stock_updated')
  }, [])

  const removeFromRestockQueue = useCallback((id) => {
    setRestockQueue(prev => prev.filter(r => r.id !== id))
  }, [])

  // ─── Activity Log ─────────────────────────────────────
  function logActivity(message, type = 'general') {
    setActivityLog(prev => {
      const entry = { id: generateId(), message, type, timestamp: new Date().toISOString() }
      const updated = [entry, ...prev]
      return updated.slice(0, 50)
    })
  }

  // ─── User Profile Actions ─────────────────────────────
  const updateUserProfile = useCallback((userId, profileData) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, ...profileData } : u
    ))
    if (session && session.id === userId) {
      setSession(prev => ({ ...prev, ...profileData }))
    }
    logActivity('Profile updated', 'general')
    return { success: true }
  }, [session])

  const changePassword = useCallback((userId, currentPassword, newPassword) => {
    const user = users.find(u => u.id === userId)
    if (!user) return { success: false, error: 'User not found' }
    if (user.password !== currentPassword) {
      return { success: false, error: 'Current password is incorrect' }
    }
    setUsers(prev => prev.map(u =>
      u.id === userId ? { ...u, password: newPassword } : u
    ))
    logActivity('Password changed', 'general')
    return { success: true }
  }, [users])

  // ─── Setters for seed data ────────────────────────────
  const setInitialData = useCallback((data) => {
    if (data.users) setUsers(data.users)
    if (data.categories) setCategories(data.categories)
    if (data.products) setProducts(data.products)
    if (data.orders) setOrders(data.orders)
    if (data.restockQueue) setRestockQueue(data.restockQueue)
    if (data.activityLog) setActivityLog(data.activityLog)
  }, [])

  return {
    // State
    users,
    session,
    categories,
    products,
    orders,
    restockQueue,
    activityLog,

    // Auth
    login,
    signup,
    logout,
    sendOtp,
    verifyOtp,
    resetPassword,
    updateUserProfile,
    changePassword,

    // Categories
    addCategory,
    deleteCategory,

    // Products
    addProduct,
    updateProduct,
    deleteProduct,

    // Orders
    addOrder,
    updateOrderStatus,
    cancelOrder,

    // Restock
    restockProduct,
    removeFromRestockQueue,

    // Activity
    logActivity,

    // Seeding
    setInitialData,
  }
}
