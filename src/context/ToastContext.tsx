import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { cn } from '../lib/utils'

type ToastKind = 'success' | 'error' | 'info'
interface Toast {
  id: number
  kind: ToastKind
  message: string
  key?: string
}
interface ToastApi {
  success: (message: string, key?: string) => void
  error: (message: string, key?: string) => void
  info: (message: string, key?: string) => void
}

const ToastContext = createContext<ToastApi | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const counter = useRef(0)

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const push = useCallback(
    (kind: ToastKind, message: string, key?: string) => {
      const id = ++counter.current
      // Si llega un aviso con la misma "key" se reemplaza (evita amontonar "Progreso guardado").
      setToasts((t) => [...t.filter((x) => !key || x.key !== key), { id, kind, message, key }].slice(-3))
      setTimeout(() => dismiss(id), kind === 'error' ? 5000 : 2600)
    },
    [dismiss],
  )

  const api = useRef<ToastApi>({
    success: (m, k) => push('success', m, k),
    error: (m, k) => push('error', m, k),
    info: (m, k) => push('info', m, k),
  }).current

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex flex-col items-center gap-2 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const Icon = t.kind === 'success' ? CircleCheck : t.kind === 'error' ? CircleAlert : Info
          return (
            <div
              key={t.id}
              role="status"
              className={cn(
                'pointer-events-auto flex w-full max-w-sm animate-fade-up items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-navy-900/20',
                t.kind === 'success' && 'bg-navy',
                t.kind === 'error' && 'bg-red-600',
                t.kind === 'info' && 'bg-royal',
              )}
            >
              <Icon className={cn('size-5 shrink-0', t.kind === 'success' && 'text-orange')} />
              <span className="flex-1">{t.message}</span>
              <button onClick={() => dismiss(t.id)} className="rounded-full p-1 opacity-70 hover:opacity-100" aria-label="Cerrar">
                <X className="size-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast debe usarse dentro de ToastProvider')
  return ctx
}
