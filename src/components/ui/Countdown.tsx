import { useEffect, useState } from 'react'
import { Flag } from 'lucide-react'
import { EVENT } from '../../data/checklist'
import { cn } from '../../lib/utils'

const TARGET = new Date(EVENT.startsAt).getTime()

function remaining(now: number) {
  const ms = Math.max(0, TARGET - now)
  const totalMin = Math.floor(ms / 60000)
  return {
    done: ms === 0,
    days: Math.floor(totalMin / 1440),
    hours: Math.floor((totalMin % 1440) / 60),
    minutes: totalMin % 60,
  }
}

function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

function Unit({ value, label, light }: { value: number; label: string; light?: boolean }) {
  return (
    <div className={cn('flex min-w-0 flex-1 flex-col items-center rounded-2xl px-2 py-2.5', light ? 'bg-white/10' : 'bg-navy')}>
      <span key={value} className="animate-pop font-wide text-3xl leading-none tabular-nums text-orange sm:text-4xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white/75">{label}</span>
    </div>
  )
}

/** Contador regresivo en vivo hasta el inicio de Escuela de Guerreros 2027. */
export function Countdown({ variant = 'dark', className }: { variant?: 'dark' | 'card'; className?: string }) {
  const r = remaining(useNow())
  const date = new Date(TARGET).toLocaleString('es-HN', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'America/Tegucigalpa' })

  if (r.done) {
    return (
      <div className={cn('flex items-center gap-3 rounded-3xl bg-orange p-4 text-white shadow-lg shadow-orange/30', className)}>
        <Flag className="size-6 shrink-0" />
        <p className="font-wide text-sm sm:text-base">¡Escuela de Guerreros 2027 ya comenzó!</p>
      </div>
    )
  }

  const light = variant === 'card'
  return (
    <section
      aria-label="Cuenta regresiva para Escuela de Guerreros 2027"
      className={cn('rounded-3xl p-4', light ? 'bg-royal text-white shadow-xl shadow-royal/25' : 'bg-white shadow-sm ring-1 ring-navy/10', className)}
    >
      <p className={cn('mb-3 flex items-center justify-center gap-2 text-center text-[11px] font-extrabold uppercase tracking-widest', light ? 'text-white/80' : 'text-royal')}>
        <Flag className="size-3.5 text-orange" /> Faltan para la aventura
      </p>
      <div className="flex gap-2" aria-live="off">
        <Unit value={r.days} label={r.days === 1 ? 'Día' : 'Días'} light={light} />
        <Unit value={r.hours} label={r.hours === 1 ? 'Hora' : 'Horas'} light={light} />
        <Unit value={r.minutes} label={r.minutes === 1 ? 'Minuto' : 'Minutos'} light={light} />
      </div>
      <p className={cn('mt-2.5 text-center text-xs font-semibold first-letter:uppercase', light ? 'text-white/70' : 'text-navy/60')}>{date}</p>
    </section>
  )
}
