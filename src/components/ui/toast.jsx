import * as React from 'react'
import { CheckCircle, XCircle, AlertTriangle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const ToastContext = React.createContext(null)

export function ToastProvider({ children, toasts, removeToast }) {
  return (
    <ToastContext.Provider value={{ toasts, removeToast }}>
      {children}
      <ToastViewport toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastViewport({ toasts, removeToast }) {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  )
}

function Toast({ toast, onClose }) {
  const icons = {
    success: <CheckCircle className="h-5 w-5 text-accent-green" />,
    error: <XCircle className="h-5 w-5 text-accent-red" />,
    warning: <AlertTriangle className="h-5 w-5 text-accent-amber" />,
  }

  const bgColors = {
    success: 'border-accent-green/30 bg-accent-green/10',
    error: 'border-accent-red/30 bg-accent-red/10',
    warning: 'border-accent-amber/30 bg-accent-amber/10',
  }

  return (
    <div className={cn(
      'pointer-events-auto flex items-center gap-3 rounded-lg border p-4 shadow-lg toast-enter bg-card',
      bgColors[toast.type] || 'border-border'
    )}>
      {icons[toast.type]}
      <p className="flex-1 text-sm text-text-primary">{toast.message}</p>
      <button onClick={onClose} className="text-text-muted hover:text-text-primary transition-colors">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export { Toast, ToastContext }
