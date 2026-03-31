import React from 'react'
import { Badge } from '@/components/ui/badge'

const statusConfig = {
  // Order statuses
  Pending: { variant: 'warning', label: 'Pending' },
  Confirmed: { variant: 'default', label: 'Confirmed' },
  Shipped: { variant: 'purple', label: 'Shipped' },
  Delivered: { variant: 'success', label: 'Delivered' },
  Cancelled: { variant: 'muted', label: 'Cancelled' },
  // Stock statuses
  in_stock: { variant: 'success', label: 'Active' },
  low_stock: { variant: 'warning', label: 'Low Stock' },
  out_of_stock: { variant: 'danger', label: 'Out of Stock' },
  // Restock priority
  High: { variant: 'danger', label: 'High' },
  Medium: { variant: 'warning', label: 'Medium' },
  Low: { variant: 'default', label: 'Low' },
}

export default function StatusBadge({ status, className }) {
  const config = statusConfig[status] || { variant: 'outline', label: status }
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  )
}
