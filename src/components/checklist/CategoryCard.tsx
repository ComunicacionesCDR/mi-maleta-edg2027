import { useState } from 'react'
import { ChevronDown, CircleCheck, PartyPopper } from 'lucide-react'
import type { Category, Role } from '../../types'
import { cn } from '../../lib/utils'
import { CategoryIcon } from './CategoryIcon'
import { ShirtSchedule } from './ShirtSchedule'
import { ShirtShopPromo } from './ShirtShopPromo'
import { RoleSwitch } from './RoleSwitch'
import { ChecklistItemRow } from './ChecklistItemRow'

export type ItemFilter = 'todos' | 'pendientes' | 'listos'

const TONES = {
  royal: 'bg-royal shadow-royal/25',
  navy: 'bg-navy shadow-navy/25',
  sky: 'bg-sky shadow-sky/30',
}

interface Props {
  category: Category
  completed: Set<string>
  filter: ItemFilter
  onToggle: (id: string) => void
  index: number
  role: Role
  roleChosen: boolean
  onRoleChange: (role: Role) => void
}

export function CategoryCard({ category, completed, filter, onToggle, index, role, roleChosen, onRoleChange }: Props) {
  const title = category.titleByRole?.[role] ?? category.title
  const schedule = category.schedules?.[role] ?? category.schedule
  const [open, setOpen] = useState(true)
  const done = category.items.filter((i) => completed.has(i.id)).length
  const total = category.items.length
  const isComplete = done === total
  const visible = category.items.filter((i) =>
    filter === 'todos' ? true : filter === 'pendientes' ? !completed.has(i.id) : completed.has(i.id),
  )

  if (filter === 'listos' && visible.length === 0) return null

  return (
    <section
      id={`cat-${category.id}`}
      style={{ animationDelay: `${index * 60}ms` }}
      className={cn(
        'relative w-full animate-fade-up scroll-mt-28 overflow-hidden rounded-[1.75rem] text-white shadow-xl transition-shadow',
        // La sección de camisas es más larga: ocupa todo el ancho para no dejar huecos al lado.
        category.schedules && 'lg:col-span-2',
        // Si está abierta, se estira a la altura de la tarjeta vecina para que la fila quede pareja.
        open ? 'lg:self-stretch' : 'lg:self-start',
        TONES[category.tone],
        category.highlight && 'ring-4 ring-orange ring-offset-2 ring-offset-paper',
        isComplete && !category.highlight && 'ring-4 ring-orange/70 ring-offset-2 ring-offset-paper',
      )}
    >
      <div className="bg-stripes pointer-events-none absolute inset-0 opacity-60" />
      {category.highlight && (
        <div className="absolute -right-1 top-3 rotate-3 rounded-l-xl bg-orange px-3 py-1 text-[10px] font-extrabold tracking-widest shadow-lg">
          ¡PRIORIDAD!
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="relative flex w-full items-center gap-3 p-4 pb-3 text-left sm:p-5 sm:pb-3"
        aria-expanded={open}
      >
        <div className={cn('grid size-12 shrink-0 place-items-center rounded-2xl', isComplete ? 'bg-orange' : 'bg-white/15')}>
          {isComplete ? <CircleCheck className="size-7" strokeWidth={2.5} /> : <CategoryIcon name={category.icon} className="size-6" />}
        </div>
        <div className="min-w-0 flex-1 pr-14">
          <h3 className="font-wide text-[1.05rem] leading-tight sm:text-xl">{title}</h3>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-orange transition-[width] duration-500" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            <span className="text-xs font-bold text-white/85">
              {done}/{total}
            </span>
            {category.optional && (
              <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider">OPCIONAL</span>
            )}
            {isComplete && <span className="rounded-md bg-orange px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider">COMPLETA</span>}
          </div>
        </div>
        <ChevronDown className={cn('absolute right-4 top-1/2 size-6 -translate-y-1/2 text-white/70 transition-transform sm:right-5', open && 'rotate-180', category.highlight && 'top-[62%]')} />
      </button>

      {open && (
        <div className="relative px-3 pb-4 sm:px-4 sm:pb-5">
          {category.schedules && <RoleSwitch role={role} chosen={roleChosen} onChange={onRoleChange} />}
          {category.subtitle && (
            <p className="mx-1 mb-3 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold leading-relaxed text-white/90">
              {category.optional ? (
                <>
                  <span className="font-extrabold text-orange">ES OPCIONAL</span> · {category.subtitle.replace(/^Es opcional · /, '')}
                </>
              ) : (
                category.subtitle
              )}
            </p>
          )}
          {visible.length > 0 ? (
            <ul className={cn('space-y-2', category.schedules && 'lg:grid lg:grid-cols-2 lg:gap-2 lg:space-y-0')}>
              {visible.map((item) => (
                <ChecklistItemRow key={item.id} item={item} checked={completed.has(item.id)} onToggle={onToggle} />
              ))}
            </ul>
          ) : (
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-4 text-sm font-semibold">
              <PartyPopper className="size-5 text-orange" /> ¡Todo listo en esta categoría!
            </div>
          )}
          {schedule && filter === 'todos' && <ShirtSchedule schedule={schedule} completed={completed} />}
          {category.id === 'parabolica' && <ShirtShopPromo />}
        </div>
      )}
    </section>
  )
}
