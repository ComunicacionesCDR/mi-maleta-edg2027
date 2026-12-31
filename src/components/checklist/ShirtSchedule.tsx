import { Check, Home, MapPin } from 'lucide-react'
import type { ScheduleDay } from '../../types'
import { ALL_ITEMS } from '../../data/checklist'
import { cn } from '../../lib/utils'

const byId = new Map(ALL_ITEMS.map((i) => [i.id, i]))

/** Calendario horizontal: qué camisa se usa cada día del evento. */
export function ShirtSchedule({ schedule, completed }: { schedule: ScheduleDay[]; completed: Set<string> }) {
  return (
    <div className="mt-4">
      <p className="mx-1 mb-2 text-[11px] font-extrabold uppercase tracking-widest text-white/85">¿Qué camisa uso cada día?</p>
      <ol className="-mx-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 pb-2 [scrollbar-width:thin] sm:-mx-4 sm:px-4">
        {schedule.map((d) => {
          const item = d.itemId ? byId.get(d.itemId) : undefined
          const packed = !!d.itemId && completed.has(d.itemId)
          const extra = d.extraItemId ? byId.get(d.extraItemId) : undefined
          const extraPacked = !!d.extraItemId && completed.has(d.extraItemId)
          return (
            <li key={`${d.day}-${d.date}`} className="w-32 shrink-0 snap-start overflow-hidden rounded-2xl bg-white text-navy shadow-md">
              <div className="flex items-baseline justify-between bg-navy px-2.5 py-1.5 text-white">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">{d.day}</span>
                <span className="font-wide text-base leading-none text-orange">{d.date}</span>
              </div>
              {item ? (
                <div className="relative">
                  <img src={`${import.meta.env.BASE_URL}${item.image}`} alt={item.label} loading="lazy" className="aspect-square w-full object-cover" />
                  <span
                    className={cn(
                      'absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full shadow',
                      packed ? 'bg-orange text-white' : 'bg-white/90 text-navy/30 ring-1 ring-navy/15',
                    )}
                    title={packed ? 'Ya empacada' : 'Aún no empacada'}
                  >
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                </div>
              ) : (
                <div className="grid aspect-square place-items-center bg-sky-100 p-2 text-center">
                  <div className="flex flex-col items-center gap-1.5 text-royal">
                    {d.date === 4 ? <MapPin className="size-6" /> : <Home className="size-6" />}
                    <span className="text-[11px] font-extrabold uppercase leading-tight">{d.text}</span>
                    {d.subText && <span className="rounded-md bg-orange px-1.5 py-0.5 text-[10px] font-extrabold uppercase leading-tight text-white">{d.subText}</span>}
                  </div>
                </div>
              )}
              <p className="min-h-10 px-2 py-1.5 text-[10px] font-bold uppercase leading-tight text-navy/80">
                {item ? item.label.replace(/^Camisa /, '') : ' '}
                {extra && (
                  <span className={cn('mt-1 block font-extrabold', extraPacked ? 'text-orange' : 'text-royal')}>
                    + {d.extraText}
                  </span>
                )}
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
