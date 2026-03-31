import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function RestockModal({ open, onOpenChange, product, onSubmit }) {
  const [qty, setQty] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setQty('')
      setError('')
    }
  }, [open])

  const handleSubmit = (e) => {
    e.preventDefault()
    const num = Number(qty)
    if (!num || num <= 0) {
      setError('Enter a valid positive quantity')
      return
    }
    onSubmit(product.productId, num)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Restock Product</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 mb-4">
          <p className="text-sm text-text-secondary">Product: <span className="text-text-primary font-medium">{product?.productName}</span></p>
          <p className="text-sm text-text-secondary">Current Stock: <span className="text-accent-amber font-medium">{product?.currentStock}</span></p>
          <p className="text-sm text-text-secondary">Min Threshold: <span className="text-text-primary font-medium">{product?.threshold}</span></p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="restockQty">Quantity to Add</Label>
            <Input
              id="restockQty"
              type="number"
              min="1"
              value={qty}
              onChange={e => { setQty(e.target.value); setError('') }}
              className="mt-1"
              placeholder="Enter quantity"
            />
            {error && <p className="text-xs text-accent-red mt-1">{error}</p>}
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" variant="success">Restock</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
