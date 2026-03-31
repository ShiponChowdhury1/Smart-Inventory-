import React, { useState, useMemo } from 'react'
import { Badge } from '@/components/ui/badge'
import Pagination from '@/components/shared/Pagination'
import EmptyState from '@/components/shared/EmptyState'
import { formatDateTime } from '@/lib/utils'
import { Activity } from 'lucide-react'

const PAGE_SIZE = 20

const typeConfig = {
  order_created: { color: 'bg-accent-blue', label: 'Order Created', badge: 'default' },
  order_updated: { color: 'bg-accent-purple', label: 'Order Updated', badge: 'purple' },
  stock_updated: { color: 'bg-accent-green', label: 'Stock Updated', badge: 'success' },
  product_added: { color: 'bg-accent-amber', label: 'Product Added', badge: 'warning' },
  restock_added: { color: 'bg-accent-red', label: 'Restock Added', badge: 'danger' },
  general: { color: 'bg-text-muted', label: 'General', badge: 'outline' },
}

export default function ActivityPage({ store }) {
  const { activityLog } = store
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(activityLog.length / PAGE_SIZE)
  const pageData = activityLog.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  if (activityLog.length === 0) {
    return (
      <div className="space-y-4 animate-fadeIn">
        <h1 className="text-2xl font-syne font-bold text-text-primary">Activity Log</h1>
        <EmptyState icon={Activity} title="No activity yet" description="Actions you perform will appear here." />
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-syne font-bold text-text-primary">Activity Log</h1>
        <p className="text-sm text-text-muted">Track all system activities</p>
      </div>

      {/* Timeline */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-border" />

          <div className="space-y-6">
            {pageData.map((entry) => {
              const config = typeConfig[entry.type] || typeConfig.general
              return (
                <div key={entry.id} className="flex items-start gap-4 relative animate-slideIn">
                  <div className="relative z-10 mt-1">
                    <div className={`w-[18px] h-[18px] rounded-full ${config.color} border-[3px] border-card`} />
                  </div>
                  <div className="flex-1 min-w-0 pb-2">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <p className="text-sm text-text-primary">{entry.message}</p>
                      <Badge variant={config.badge} className="text-[10px] shrink-0">{config.label}</Badge>
                    </div>
                    <p className="text-xs text-text-muted mt-1">{formatDateTime(entry.timestamp)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {activityLog.length > PAGE_SIZE && (
        <Pagination currentPage={page} totalPages={totalPages} totalItems={activityLog.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      )}
    </div>
  )
}
