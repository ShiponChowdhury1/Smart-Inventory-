import React, { useState } from 'react'
import { Plus, Trash2, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TableRow, TableCell } from '@/components/ui/table'
import DataTable from '@/components/shared/DataTable'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import CategoryModal from '@/components/modals/CategoryModal'
import { formatDate } from '@/lib/utils'

export default function CategoriesPage({ store, toast }) {
  const { categories, products, addCategory, deleteCategory } = store
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState(null)

  const getProductCount = (catName) => products.filter(p => p.category === catName).length

  const columns = [
    { label: 'Category Name' },
    { label: 'Products Count' },
    { label: 'Created Date' },
    { label: 'Actions', className: 'text-right' },
  ]

  const handleAdd = (data) => {
    addCategory(data)
    toast.success('Category added successfully')
  }

  const handleDelete = () => {
    if (deleteDialog) {
      deleteCategory(deleteDialog.id)
      toast.success('Category deleted')
      setDeleteDialog(null)
    }
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-syne font-bold text-text-primary">Categories</h1>
          <p className="text-sm text-text-muted">Organize your products</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Category
        </Button>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map(cat => (
          <div key={cat.id} className="bg-card border border-border rounded-xl p-5 flex items-center gap-3 hover:border-accent-blue/30 transition-colors group">
            <div className="p-2.5 rounded-lg bg-accent-blue/10">
              <Tag className="h-5 w-5 text-accent-blue" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-text-primary truncate">{cat.name}</p>
              <p className="text-xs text-text-muted">{getProductCount(cat.name)} products</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => setDeleteDialog(cat)}
            >
              <Trash2 className="h-4 w-4 text-accent-red" />
            </Button>
          </div>
        ))}
      </div>

      {/* Also show as table for detail */}
      <DataTable
        columns={columns}
        data={categories}
        emptyMessage="No categories yet"
        renderRow={(cat) => (
          <TableRow key={cat.id}>
            <TableCell className="font-medium text-text-primary">{cat.name}</TableCell>
            <TableCell className="text-text-secondary">{getProductCount(cat.name)}</TableCell>
            <TableCell className="text-text-muted">{formatDate(cat.createdAt)}</TableCell>
            <TableCell className="text-right">
              <Button variant="ghost" size="icon" onClick={() => setDeleteDialog(cat)}>
                <Trash2 className="h-4 w-4 text-accent-red" />
              </Button>
            </TableCell>
          </TableRow>
        )}
      />

      <CategoryModal open={modalOpen} onOpenChange={setModalOpen} categories={categories} onSubmit={handleAdd} />

      <ConfirmDialog
        open={!!deleteDialog}
        onOpenChange={() => setDeleteDialog(null)}
        title="Delete Category"
        description={
          deleteDialog && getProductCount(deleteDialog.name) > 0
            ? `Warning: "${deleteDialog.name}" has ${getProductCount(deleteDialog.name)} product(s). Deleting this category won't remove the products, but they'll be uncategorized.`
            : `Are you sure you want to delete "${deleteDialog?.name}"?`
        }
        onConfirm={handleDelete}
      />
    </div>
  )
}
