import { create } from "zustand"

export type ToastType = "success" | "error" | "info" | "like" | "collect"

export interface ToastItem {
  id: number
  type: ToastType
  message: string
}

interface ToastState {
  toasts: ToastItem[]
  show: (message: string, type?: ToastType) => void
  remove: (id: number) => void
}

let toastId = 0

export const useToast = create<ToastState>((set) => ({
  toasts: [],
  show: (message, type = "info") => {
    const id = ++toastId
    set((s) => ({ toasts: [...s.toasts, { id, type, message }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 2400)
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))
