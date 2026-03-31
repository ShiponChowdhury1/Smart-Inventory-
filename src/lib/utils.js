import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function generateOrderNumber(ordersLength) {
  return 'ORD-' + String(1001 + ordersLength).padStart(4, '0')
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDateTime(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export function getStockStatus(stock, threshold) {
  if (stock === 0) return 'out_of_stock'
  if (stock < threshold) return 'low_stock'
  return 'in_stock'
}

export function getRestockPriority(stock, threshold) {
  if (stock === 0) return 'High'
  if (stock <= threshold / 2) return 'Medium'
  return 'Low'
}
