import React from 'react'
import { PackageOpen } from 'lucide-react'

export default function EmptyState({ icon: Icon = PackageOpen, title = 'No data found', description = 'Nothing to display here yet.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="p-4 rounded-full bg-surface mb-4">
        <Icon className="h-10 w-10 text-text-muted" />
      </div>
      <h3 className="text-lg font-syne font-semibold text-text-primary mb-1">{title}</h3>
      <p className="text-sm text-text-muted max-w-sm">{description}</p>
    </div>
  )
}
