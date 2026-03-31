import React, { useState, useMemo } from 'react'
import { Plus, Eye, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TableRow, TableCell } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import DataTable from '@/components/shared/DataTable'
import SearchFilter from '@/components/shared/SearchFilter'
import Pagination from '@/components/shared/Pagination'
import StatusBadge from '@/components/shared/StatusBadge'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import OrderModal from '@/components/modals/OrderModal'
import { formatCurrency, formatDate } from '@/lib/utils'

const PAGE_SIZE = 10
const ORDER_STATUSES = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']
const NEXT_STATUSES = {
  Pending: ['Confirmed', 'Cancelled'],
  Confirmed: ['Shipped', 'Cancelled'],
  Shipped: ['Delivered'],
}

export default function OrdersPage({ store, toast }) {
  const { orders, products, addOrder, updateOrderStatus, cancelOrder } = store
  const [search, setSearch] = useState('')
  const [statusTab, setStatusTab] = useState('All')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [cancelDialog, setCancelDialog] = useState(null)

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchSearch = o.customerName.toLowerCase().includes(search.toLowerCase()) || o.orderNumber.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusTab === 'All' || o.status === statusTab
      return matchSearch && matchStatus
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [orders, search, statusTab])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const columns = [
    { label: 'Order #' },
    { label: 'Customer' },
    { label: 'Items' },
    { label: 'Total' },
    { label: 'Status' },
    { label: 'Date' },
    { label: 'Actions', className: 'text-right' },
  ]

  const handleCreate = (data) => {
    addOrder(data)
    toast.success('Order created successfully')
  }

  const handleStatusChange = (orderId, newStatus) => {
    if (newStatus === 'Cancelled') {
      cancelOrder(orderId)
      toast.success('Order cancelled — stock restored')
    } else {
      updateOrderStatus(orderId, newStatus)
      toast.success(`Order status updated to ${newStatus}`)
    }
  }

  const handleCancel = () => {
    if (cancelDialog) {
      cancelOrder(cancelDialog.id)
      toast.success('Order cancelled — stock restored')
      setCancelDialog(null)
    }
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-syne font-bold text-text-primary">Orders</h1>
          <p className="text-sm text-text-muted">Track and manage customer orders</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Create Order
        </Button>
      </div>

      {/* Status Tabs */}
      <Tabs value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
        <TabsList className="flex-wrap">
          {ORDER_STATUSES.map(s => (
            <TabsTrigger key={s} value={s} className="text-xs">{s}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <SearchFilter
        searchValue={search}
        onSearchChange={(v) => { setSearch(v); setPage(1) }}
        searchPlaceholder="Search by customer or order number..."
      />

      <DataTable
        columns={columns}
        data={pageData}
        emptyMessage="No orders found"
        renderRow={(order) => (
          <React.Fragment key={order.id}>
            <TableRow>
              <TableCell className="font-mono text-accent-blue font-medium">{order.orderNumber}</TableCell>
              <TableCell className="text-text-primary">{order.customerName}</TableCell>
              <TableCell className="text-text-secondary">{order.items.length} item(s)</TableCell>
              <TableCell className="text-text-primary font-medium">{formatCurrency(order.total)}</TableCell>
              <TableCell><StatusBadge status={order.status} /></TableCell>
              <TableCell className="text-text-muted">{formatDate(order.createdAt)}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
                    <Eye className="h-4 w-4 text-text-muted" />
                  </Button>
                  {NEXT_STATUSES[order.status] && (
                    <Select onValueChange={(v) => handleStatusChange(order.id, v)}>
                      <SelectTrigger className="w-[120px] h-8 text-xs">
                        <SelectValue placeholder="Update" />
                      </SelectTrigger>
                      <SelectContent>
                        {NEXT_STATUSES[order.status].map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  {(order.status === 'Pending' || order.status === 'Confirmed') && (
                    <Button variant="ghost" size="icon" onClick={() => setCancelDialog(order)}>
                      <X className="h-4 w-4 text-accent-red" />
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
            {/* Expanded Details */}
            {expandedOrder === order.id && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7}>
                  <div className="bg-surface rounded-lg p-4 border border-border animate-slideIn">
                    <h4 className="text-sm font-semibold text-text-primary mb-2 font-syne">Order Details</h4>
                    <div className="space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-text-secondary">{item.productName} × {item.quantity}</span>
                          <span className="text-text-primary">{formatCurrency(item.price * item.quantity)}</span>
                        </div>
                      ))}
                      <div className="border-t border-border mt-2 pt-2 flex justify-between font-semibold">
                        <span className="text-text-primary">Total</span>
                        <span className="text-accent-blue">{formatCurrency(order.total)}</span>
                      </div>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </React.Fragment>
        )}
      />

      {filtered.length > PAGE_SIZE && (
        <Pagination currentPage={page} totalPages={totalPages} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      )}

      <OrderModal open={modalOpen} onOpenChange={setModalOpen} products={products} onSubmit={handleCreate} />

      <ConfirmDialog
        open={!!cancelDialog}
        onOpenChange={() => setCancelDialog(null)}
        title="Cancel Order"
        description={`Cancel order ${cancelDialog?.orderNumber}? Stock will be restored for all items.`}
        onConfirm={handleCancel}
        confirmText="Cancel Order"
      />
    </div>
  )
}
