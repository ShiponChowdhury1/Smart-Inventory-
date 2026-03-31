import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-accent-blue/20 text-accent-blue',
        success: 'border-transparent bg-accent-green/20 text-accent-green',
        warning: 'border-transparent bg-accent-amber/20 text-accent-amber',
        danger: 'border-transparent bg-accent-red/20 text-accent-red',
        purple: 'border-transparent bg-accent-purple/20 text-accent-purple',
        outline: 'border-border text-text-secondary',
        muted: 'border-transparent bg-white/10 text-text-muted',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
