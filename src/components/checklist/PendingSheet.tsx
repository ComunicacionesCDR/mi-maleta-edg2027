import { Check, PartyPopper } from 'lucide-react'
import { categoriesFor } from '../../data/checklist'
import type { Role } from '../../types'
import { Modal } from '../ui/Modal'
import { CategoryIcon } from './CategoryIcon'

interface Props {
  open: boolean
  onClose: () => void
  completed: Set<string>
  onToggle: (id: string) => void
  role: Role
}

export function PendingSheet({ open, onClose, completed, onToggle, role }: Props) {
  const groups = categoriesFor(role).map((c) => ({ ...c, pending: c.items.filter((i) => !completed.has(i.id)) })).filter((g) => g.pending.length)
  return (
    <Modal open={open} onClose={onClose} title="Lo que te falta">
      {groups.length === 0 ? (
        <div className="flex flex-col items-center py-6 text-center">
          <PartyPopper className="size-10 text-orange" />
          <p className="mt-3 font-bold text-navy">¡No tienes nada pendiente!</p>
        </div>
      ) : (
        <div className="space-y-5">
          {groups.map((g) => (
            <div key={g.id}>
              <p className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-royal">
                <CategoryIcon name={g.icon} className="size-4 text-orange" /> {g.titleByRole?.[role] ?? g.title}
                {g.optional && <span className="rounded bg-sky-100 px-1.5 text-[10px] text-sky">OPCIONAL</span>}
              </p>
              <ul className="space-y-1.5">
                {g.pending.map((i) => (
                  <li key={i.id} className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2">
                    <span className="flex-1 text-sm font-semibold uppercase text-navy">
                      {i.label}
                      {i.tag && <span className="ml-2 rounded bg-orange px-1 text-[9px] font-extrabold text-white">{i.tag}</span>}
                    </span>
                    <button
                      onClick={() => onToggle(i.id)}
                      className="grid size-8 shrink-0 place-items-center rounded-lg border-2 border-navy/20 text-navy/30 transition hover:border-orange hover:bg-orange hover:text-white"
                      aria-label={`Marcar ${i.label}`}
                    >
                      <Check className="size-4" strokeWidth={3} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Modal>
  )
}
