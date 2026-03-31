import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function ProductModal({ open, onOpenChange, product, categories, onSubmit }) {
  const [form, setForm] = useState({ name: '', category: '', price: '', stock: '', threshold: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        category: product.category || '',
        price: String(product.price || ''),
        stock: String(product.stock || ''),
        threshold: String(product.threshold || ''),
      })
    } else {
      setForm({ name: '', category: '', price: '', stock: '', threshold: '' })
    }
    setErrors({})
  }, [product, open])

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Required'
    if (!form.category) errs.category = 'Required'
    if (!form.price || Number(form.price) <= 0) errs.price = 'Must be positive'
    if (form.stock === '' || Number(form.stock) < 0) errs.stock = 'Must be 0 or positive'
    if (!form.threshold || Number(form.threshold) <= 0) errs.threshold = 'Must be positive'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      threshold: Number(form.threshold),
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{product ? 'Edit Product' : 'Add Product'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="mt-1" />
            {errors.name && <p className="text-xs text-accent-red mt-1">{errors.name}</p>}
          </div>
          <div>
            <Label>Category</Label>
            <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {categories.map(c => (
                  <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-xs text-accent-red mt-1">{errors.category}</p>}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label htmlFor="price">Price ($)</Label>
              <Input id="price" type="number" step="0.01" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="mt-1" />
              {errors.price && <p className="text-xs text-accent-red mt-1">{errors.price}</p>}
            </div>
            <div>
              <Label htmlFor="stock">Stock</Label>
              <Input id="stock" type="number" min="0" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} className="mt-1" />
              {errors.stock && <p className="text-xs text-accent-red mt-1">{errors.stock}</p>}
            </div>
            <div>
              <Label htmlFor="threshold">Threshold</Label>
              <Input id="threshold" type="number" min="1" value={form.threshold} onChange={e => setForm(f => ({ ...f, threshold: e.target.value }))} className="mt-1" />
              {errors.threshold && <p className="text-xs text-accent-red mt-1">{errors.threshold}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">{product ? 'Update' : 'Add'} Product</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
