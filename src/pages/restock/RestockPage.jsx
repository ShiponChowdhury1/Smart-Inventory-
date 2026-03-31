import React, { useState, useMemo } from 'react'
import { RefreshCw, Trash2, AlertTriangle, PackageCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TableRow, TableCell } from '@/components/ui/table'
import DataTable from '@/components/shared/DataTable'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import RestockModal from '@/components/modals/RestockModal'
import { formatDateTime } from '@/lib/utils'

export default function RestockPage({ store, toast }) {
  const { restockQueue, restockProduct, removeFromRestockQueue } = store
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [removeDialog, setRemoveDialog] = useState(null)

  const sorted = useMemo(() => {
    const priorityOrder = { High: 0, Medium: 1, Low: 2 }
    return [...restockQueue].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
  }, [restockQueue])

  const columns = [
    { label: 'Product' },
    { label: 'Category' },
    { label: 'Current Stock' },
    { label: 'Min Threshold' },
    { label: 'Priority' },
    { label: 'Added' },
    { label: 'Actions', className: 'text-right' },
  ]

  const handleRestock = (productId, qty) => {
    restockProduct(productId, qty)
    toast.success('Product restocked successfully')
  }

  const handleRemove = () => {
    if (removeDialog) {
      removeFromRestockQueue(removeDialog.id)
      toast.success('Removed from restock queue')
      setRemoveDialog(null)
    }
  }

  if (sorted.length === 0) {
    return (
      <div className="space-y-4 animate-fadeIn">
        <div>
          <h1 className="text-2xl font-syne font-bold text-text-primary">Restock Queue</h1>
          <p className="text-sm text-text-muted">Products below minimum threshold are queued here</p>
        </div>
        <EmptyState icon={PackageCheck} title="All products are well stocked! 🎉" description="No products need restocking right now." />
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-syne font-bold text-text-primary">Restock Queue</h1>
            <p className="text-sm text-text-muted">Products below minimum threshold are queued here</p>
          </div>
          <Badge variant="danger">{sorted.length}</Badge>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={sorted}
        renderRow={(item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium text-text-primary">{item.productName}</TableCell>
            <TableCell className="text-text-secondary">{item.category}</TableCell>
            <TableCell>
              <span className={item.currentStock === 0 ? 'text-accent-red font-bold' : 'text-accent-amber font-medium'}>{item.currentStock}</span>
            </TableCell>
            <TableCell className="text-text-muted">{item.threshold}</TableCell>
            <TableCell><StatusBadge status={item.priority} /></TableCell>
            <TableCell className="text-text-muted">{formatDateTime(item.addedAt)}</TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Button size="sm" variant="success" onClick={() => { setSelectedItem(item); setModalOpen(true) }}>
                  <RefreshCw className="h-3.5 w-3.5 mr-1" /> Restock
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setRemoveDialog(item)}>
                  <Trash2 className="h-4 w-4 text-text-muted" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        )}
      />

      <RestockModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        product={selectedItem}
        onSubmit={handleRestock}
      />

      <ConfirmDialog
        open={!!removeDialog}
        onOpenChange={() => setRemoveDialog(null)}
        title="Remove from Queue"
        description={`Remove "${removeDialog?.productName}" from the restock queue?`}
        onConfirm={handleRemove}
        confirmText="Remove"
      />
    </div>
  )
}
