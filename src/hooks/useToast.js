import { useCallback } from 'react'
import { toast as notify } from 'react-toastify'

const DEFAULT_TOAST_OPTIONS = {
  position: 'top-right',
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
}

export function useToast() {
  const addToast = useCallback((message, type = 'success', duration = 3000) => {
    return notify(message, {
      ...DEFAULT_TOAST_OPTIONS,
      autoClose: duration,
      type,
    })
  }, [])

  const removeToast = useCallback((id) => {
    notify.dismiss(id)
  }, [])

  const success = useCallback((message) => {
    return notify.success(message, DEFAULT_TOAST_OPTIONS)
  }, [])

  const error = useCallback((message) => {
    return notify.error(message, DEFAULT_TOAST_OPTIONS)
  }, [])

  const warning = useCallback((message) => {
    return notify.warning(message, DEFAULT_TOAST_OPTIONS)
  }, [])

  return { toasts: [], addToast, removeToast, success, error, warning }
}
