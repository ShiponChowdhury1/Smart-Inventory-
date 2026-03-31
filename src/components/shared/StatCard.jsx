import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export default function StatCard({ title, value, icon: Icon, color = 'blue', subtitle }) {
  const [displayValue, setDisplayValue] = useState(0)
  const numericValue = typeof value === 'number' ? value : parseFloat(value) || 0
  const isNumeric = typeof value === 'number' || !isNaN(parseFloat(value))

  const colorMap = {
    blue: { bg: 'bg-accent-blue/15', text: 'text-accent-blue', border: 'border-accent-blue/20' },
    green: { bg: 'bg-accent-green/15', text: 'text-accent-green', border: 'border-accent-green/20' },
    amber: { bg: 'bg-accent-amber/15', text: 'text-accent-amber', border: 'border-accent-amber/20' },
    red: { bg: 'bg-accent-red/15', text: 'text-accent-red', border: 'border-accent-red/20' },
    purple: { bg: 'bg-accent-purple/15', text: 'text-accent-purple', border: 'border-accent-purple/20' },
  }

  const colors = colorMap[color] || colorMap.blue

  useEffect(() => {
    if (!isNumeric) return
    const duration = 800
    const steps = 30
    const increment = numericValue / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setDisplayValue(numericValue)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [numericValue, isNumeric])

  const formatDisplay = (val) => {
    if (typeof value === 'string' && value.startsWith('$')) {
      return '$' + val.toLocaleString()
    }
    return val.toLocaleString()
  }

  return (
    <div className={cn('bg-card border border-border rounded-xl p-5 animate-fadeIn', colors.border)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold font-syne text-text-primary">
            {isNumeric ? formatDisplay(displayValue) : value}
          </p>
          {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
        </div>
        <div className={cn('p-3 rounded-xl', colors.bg)}>
          <Icon className={cn('h-5 w-5', colors.text)} />
        </div>
      </div>
    </div>
  )
}
