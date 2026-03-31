import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './store/useStore'
import { useToast } from './hooks/useToast'
import { initSeedData } from './data/seedData'
import { ToastContainer } from 'react-toastify'
import AppLayout from './components/layout/AppLayout'
import AuthPage from './pages/auth/AuthPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import ProductsPage from './pages/products/ProductsPage'
import CategoriesPage from './pages/categories/CategoriesPage'
import OrdersPage from './pages/orders/OrdersPage'
import RestockPage from './pages/restock/RestockPage'
import ActivityPage from './pages/activity/ActivityPage'
import SettingsPage from './pages/settings/SettingsPage'

function ProtectedRoute({ children, store }) {
  if (!store.session) {
    return <Navigate to="/auth" replace />
  }
  return <AppLayout store={store}>{children}</AppLayout>
}

export default function App() {
  const store = useStore()
  const toast = useToast()

  // Seed data on first load
  useEffect(() => {
    initSeedData(store)
  }, [])

  return (
    <>
      <Routes>
        {/* Public */}
        <Route path="/auth" element={
          store.session ? <Navigate to="/dashboard" replace /> : <AuthPage store={store} toast={toast} />
        } />

        {/* Protected */}
        <Route path="/dashboard" element={
          <ProtectedRoute store={store}><DashboardPage store={store} /></ProtectedRoute>
        } />
        <Route path="/products" element={
          <ProtectedRoute store={store}><ProductsPage store={store} toast={toast} /></ProtectedRoute>
        } />
        <Route path="/categories" element={
          <ProtectedRoute store={store}><CategoriesPage store={store} toast={toast} /></ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute store={store}><OrdersPage store={store} toast={toast} /></ProtectedRoute>
        } />
        <Route path="/restock" element={
          <ProtectedRoute store={store}><RestockPage store={store} toast={toast} /></ProtectedRoute>
        } />
        <Route path="/activity" element={
          <ProtectedRoute store={store}><ActivityPage store={store} /></ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute store={store}><SettingsPage store={store} toast={toast} /></ProtectedRoute>
        } />

        {/* Root redirect */}
        <Route path="/" element={<Navigate to={store.session ? '/dashboard' : '/auth'} replace />} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </>
  )
}
