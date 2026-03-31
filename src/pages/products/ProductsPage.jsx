import React, { useState, useMemo } from 'react'
import { Plus, Pencil, Trash2, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TableRow, TableCell } from '@/components/ui/table'
import DataTable from '@/components/shared/DataTable'
import SearchFilter from '@/components/shared/SearchFilter'
import Pagination from '@/components/shared/Pagination'
import StatusBadge from '@/components/shared/StatusBadge'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import ProductModal from '@/components/modals/ProductModal'
import { getStockStatus, formatCurrency } from '@/lib/utils'

const PAGE_SIZE = 10

export default function ProductsPage({ store, toast }) {
  const { products, categories, addProduct, updateProduct, deleteProduct } = store
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [deleteDialog, setDeleteDialog] = useState(null)

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
      const matchCategory = categoryFilter === 'all' || p.category === categoryFilter
      const status = getStockStatus(p.stock, p.threshold)
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && status === 'in_stock') ||
        (statusFilter === 'out' && status === 'out_of_stock') ||
        (statusFilter === 'low' && status === 'low_stock')
      return matchSearch && matchCategory && matchStatus
    })
  }, [products, search, categoryFilter, statusFilter])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const columns = [
    { label: 'Product' },
    { label: 'Category' },
    { label: 'Price' },
    { label: 'Stock' },
    { label: 'Threshold' },
    { label: 'Status' },
    { label: 'Actions', className: 'text-right' },
  ]

  const handleSubmit = (data) => {
    if (editProduct) {
      updateProduct(editProduct.id, data)
      toast.success('Product updated successfully')
    } else {
      addProduct(data)
      toast.success('Product added successfully')
    }
    setEditProduct(null)
  }

  const handleDelete = () => {
    if (deleteDialog) {
      deleteProduct(deleteDialog.id)
      toast.success('Product deleted')
      setDeleteDialog(null)
    }
  }

  const filterOptions = [
    {
      value: categoryFilter,
      onChange: (v) => { setCategoryFilter(v); setPage(1) },
      placeholder: 'Category',
      options: [{ value: 'all', label: 'All Categories' }, ...categories.map(c => ({ value: c.name, label: c.name }))],
    },
    {
      value: statusFilter,
      onChange: (v) => { setStatusFilter(v); setPage(1) },
      placeholder: 'Status',
      options: [
        { value: 'all', label: 'All Status' },
        { value: 'active', label: 'Active' },
        { value: 'low', label: 'Low Stock' },
        { value: 'out', label: 'Out of Stock' },
      ],
    },
  ]

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-syne font-bold text-text-primary">Products</h1>
          <p className="text-sm text-text-muted">Manage your inventory items</p>
        </div>
        <Button onClick={() => { setEditProduct(null); setModalOpen(true) }}>
          <Plus className="h-4 w-4 mr-2" /> Add Product
        </Button>
      </div>

      <SearchFilter
        searchValue={search}
        onSearchChange={(v) => { setSearch(v); setPage(1) }}
        searchPlaceholder="Search products..."
        filters={filterOptions}
      />

      <DataTable
        columns={columns}
        data={pageData}
        emptyMessage="No products found"
        renderRow={(product) => {
          const status = getStockStatus(product.stock, product.threshold)
          return (
            <TableRow key={product.id}>
              <TableCell className="font-medium text-text-primary">{product.name}</TableCell>
              <TableCell className="text-text-secondary">{product.category}</TableCell>
              <TableCell className="text-text-secondary">{formatCurrency(product.price)}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="text-text-primary">{product.stock}</span>
                  {product.stock < product.threshold && product.stock > 0 && (
                    <AlertTriangle className="h-3.5 w-3.5 text-accent-amber" />
                  )}
                </div>
              </TableCell>
              <TableCell className="text-text-muted">{product.threshold}</TableCell>
              <TableCell><StatusBadge status={status} /></TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" onClick={() => { setEditProduct(product); setModalOpen(true) }}>
                    <Pencil className="h-4 w-4 text-text-muted" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => setDeleteDialog(product)}>
                    <Trash2 className="h-4 w-4 text-accent-red" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )
        }}
      />

      {filtered.length > PAGE_SIZE && (
        <Pagination currentPage={page} totalPages={totalPages} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      )}

      <ProductModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        product={editProduct}
        categories={categories}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!deleteDialog}
        onOpenChange={() => setDeleteDialog(null)}
        title="Delete Product"
        description={`Are you sure you want to delete "${deleteDialog?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
      />
    </div>
  )
}
