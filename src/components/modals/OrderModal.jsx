import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Trash2, AlertCircle } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export default function OrderModal({ open, onOpenChange, products, onSubmit }) {
  const [customerName, setCustomerName] = useState('')
  const [items, setItems] = useState([{ productId: '', quantity: 1 }])
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) {
      setCustomerName('')
      setItems([{ productId: '', quantity: 1 }])
      setErrors({})
    }
  }, [open])

  const addItem = () => {
    setItems(prev => [...prev, { productId: '', quantity: 1 }])
  }

  const removeItem = (index) => {
    if (items.length === 1) return
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  const updateItem = (index, field, value) => {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item))
  }

  const getProduct = (productId) => products.find(p => p.id === productId)

  const getItemWarning = (item, index) => {
    if (!item.productId) return null
    const product = getProduct(item.productId)
    if (!product) return null

    // Check duplicate
    const dupeIndex = items.findIndex((it, i) => i !== index && it.productId === item.productId)
    if (dupeIndex !== -1) return { type: 'error', message: 'Duplicate product in order' }

    if (product.stock === 0) return { type: 'error', message: 'Currently unavailable (out of stock)' }
    if (item.quantity > product.stock) return { type: 'error', message: `Only ${product.stock} available` }
    return null
  }

  const hasConflicts = items.some((item, i) => {
    const warn = getItemWarning(item, i)
    return warn && warn.type === 'error'
  })

  const total = items.reduce((sum, item) => {
    const product = getProduct(item.productId)
    if (!product) return sum
    return sum + product.price * item.quantity
  }, 0)

  const validate = () => {
    const errs = {}
    if (!customerName.trim()) errs.customerName = 'Required'
    if (items.some(it => !it.productId)) errs.items = 'Select all products'
    if (items.some(it => it.quantity < 1)) errs.quantity = 'Min qty is 1'
    setErrors(errs)
    return Object.keys(errs).length === 0 && !hasConflicts
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const orderItems = items.map(it => {
      const product = getProduct(it.productId)
      return {
        productId: it.productId,
        productName: product.name,
        quantity: Number(it.quantity),
        price: product.price,
      }
    })
    onSubmit({
      customerName: customerName.trim(),
      items: orderItems,
      total,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Order</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="customer">Customer Name</Label>
            <Input id="customer" value={customerName} onChange={e => setCustomerName(e.target.value)} className="mt-1" placeholder="Enter customer name" />
            {errors.customerName && <p className="text-xs text-accent-red mt-1">{errors.customerName}</p>}
          </div>

          <div className="space-y-3">
            <Label>Order Items</Label>
            {items.map((item, index) => {
              const product = getProduct(item.productId)
              const warning = getItemWarning(item, index)
              return (
                <div key={index} className="space-y-1">
                  <div className="flex gap-2 items-start">
                    <div className="flex-1">
                      <Select value={item.productId} onValueChange={v => updateItem(index, 'productId', v)}>
                        <SelectTrigger><SelectValue placeholder="Select product" /></SelectTrigger>
                        <SelectContent>
                          {products.map(p => (
                            <SelectItem key={p.id} value={p.id}>
                              {p.name} — {formatCurrency(p.price)} (Stock: {p.stock})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={e => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                      className="w-20"
                      placeholder="Qty"
                    />
                    <div className="w-24 text-right text-sm text-text-secondary pt-2">
                      {product ? formatCurrency(product.price * item.quantity) : '—'}
                    </div>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeItem(index)} disabled={items.length === 1}>
                      <Trash2 className="h-4 w-4 text-text-muted" />
                    </Button>
                  </div>
                  {warning && (
                    <div className="flex items-center gap-1 text-xs text-accent-red ml-1">
                      <AlertCircle className="h-3 w-3" />
                      {warning.message}
                    </div>
                  )}
                </div>
              )
            })}
            <Button type="button" variant="outline" size="sm" onClick={addItem}>
              <Plus className="h-4 w-4 mr-1" /> Add Item
            </Button>
            {errors.items && <p className="text-xs text-accent-red">{errors.items}</p>}
          </div>

          {/* Order Summary */}
          <div className="bg-surface rounded-lg p-4 border border-border">
            <h4 className="text-sm font-semibold text-text-primary mb-2 font-syne">Order Summary</h4>
            {items.filter(it => it.productId).map((item, i) => {
              const product = getProduct(item.productId)
              if (!product) return null
              return (
                <div key={i} className="flex justify-between text-sm text-text-secondary py-1">
                  <span>{product.name} × {item.quantity}</span>
                  <span>{formatCurrency(product.price * item.quantity)}</span>
                </div>
              )
            })}
            <div className="border-t border-border mt-2 pt-2 flex justify-between">
              <span className="font-semibold text-text-primary">Total</span>
              <span className="font-bold text-lg text-accent-blue font-syne">{formatCurrency(total)}</span>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={hasConflicts}>Create Order</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
