import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'

interface Props {
  open: boolean
  onClose: () => void
  title?: ReactNode
  children: ReactNode
  className?: string
  hideClose?: boolean
}

/** Modal tipo "hoja" en móvil y centrado en pantallas grandes. */
export function Modal({ open, onClose, title, children, className, hideClose }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          'relative max-h-[88dvh] w-full animate-fade-up overflow-y-auto rounded-t-[2rem] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:max-w-md sm:rounded-[2rem]',
          className?.includes('bg-') ? '' : 'bg-white',
          className,
        )}
      >
        {!hideClose && (
          <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 text-navy/60 hover:bg-navy/5" aria-label="Cerrar">
            <X className="size-5" />
          </button>
        )}
        {title && <h2 className="mb-4 pr-8 font-wide text-lg text-royal">{title}</h2>}
        {children}
      </div>
    </div>
  )
}
