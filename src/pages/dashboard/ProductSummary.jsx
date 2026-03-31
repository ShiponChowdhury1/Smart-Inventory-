import React from 'react'
import { getStockStatus } from '@/lib/utils'
import StatusBadge from '@/components/shared/StatusBadge'

export default function ProductSummary({ products }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-base font-syne font-semibold text-text-primary mb-4">Stock Overview</h3>
      <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
        {products.map(product => {
          const status = getStockStatus(product.stock, product.threshold)
          const percentage = Math.min((product.stock / (product.threshold * 2)) * 100, 100)
          const barColor = status === 'in_stock' ? 'bg-accent-green' : status === 'low_stock' ? 'bg-accent-amber' : 'bg-accent-red'

          return (
            <div key={product.id} className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-text-primary truncate">{product.name}</p>
                  <span className="text-xs text-text-muted ml-2 shrink-0">{product.stock}</span>
                </div>
                <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${percentage}%` }} />
                </div>
              </div>
              <StatusBadge status={status} className="text-[10px] shrink-0" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
