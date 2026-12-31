import { GraduationCap, ShieldHalf } from 'lucide-react'
import type { Role } from '../../types'
import { cn } from '../../lib/utils'

const OPTIONS: { id: Role; label: string; icon: typeof ShieldHalf }[] = [
  { id: 'alumno', label: 'Soy Alumno', icon: GraduationCap },
  { id: 'lider', label: 'Soy Líder', icon: ShieldHalf },
]

/** Selector Alumno / Líder: cambia las camisas y el calendario de Parabólica. */
export function RoleSwitch({ role, chosen, onChange }: { role: Role; chosen: boolean; onChange: (r: Role) => void }) {
  return (
    <div className={cn('mx-1 mb-3 rounded-2xl p-3', chosen ? 'bg-white/10' : 'bg-orange/90 shadow-lg shadow-orange/30')}>
      <p className="mb-2 text-center text-xs font-extrabold uppercase tracking-wider">
        {chosen ? 'Tus camisas según tu grupo' : '¿Eres alumno o líder? Elige para ver tus camisas'}
      </p>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Grupo">
        {OPTIONS.map((o) => {
          const active = chosen && role === o.id
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.id)}
              className={cn(
                'flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-extrabold uppercase tracking-wide transition active:scale-[0.97]',
                active ? 'bg-white text-royal shadow-md' : 'bg-white/15 text-white hover:bg-white/25',
              )}
            >
              <o.icon className="size-5" /> {o.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
