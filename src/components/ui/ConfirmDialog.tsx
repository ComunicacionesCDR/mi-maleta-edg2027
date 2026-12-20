import type { ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'
import { Modal } from './Modal'
import { Button } from './Button'

interface Props {
  open: boolean
  title: string
  message: ReactNode
  confirmLabel: string
  cancelLabel?: string
  danger?: boolean
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ open, title, message, confirmLabel, cancelLabel = 'Cancelar', danger, loading, onConfirm, onCancel }: Props) {
  return (
    <Modal open={open} onClose={onCancel} hideClose>
      <div className="flex flex-col items-center text-center">
        <div className={`mb-4 grid size-14 place-items-center rounded-2xl ${danger ? 'bg-red-50 text-red-600' : 'bg-orange-100 text-orange'}`}>
          <TriangleAlert className="size-7" />
        </div>
        <h2 className="font-wide text-lg text-navy">{title}</h2>
        <div className="mt-2 text-sm leading-relaxed text-navy/75">{message}</div>
        <div className="mt-6 grid w-full gap-2">
          <Button variant={danger ? 'danger' : 'primary'} size="lg" onClick={onConfirm} loading={loading} full>
            {confirmLabel}
          </Button>
          <Button variant="ghost" onClick={onCancel} disabled={loading} full>
            {cancelLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
