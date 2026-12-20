import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function StatCard({ icon, label, value, hint, accent }: { icon: ReactNode; label: string; value: ReactNode; hint?: string; accent?: 'orange' | 'royal' | 'sky' | 'navy' }) {
  const colors = { orange: 'bg-orange', royal: 'bg-royal', sky: 'bg-sky', navy: 'bg-navy' }
  return (
    <div className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-navy/5 sm:p-5">
      <div className={cn('grid size-12 shrink-0 place-items-center rounded-2xl text-white', colors[accent ?? 'royal'])}>{icon}</div>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-navy/55">{label}</p>
        <p className="font-wide text-2xl leading-tight text-navy">{value}</p>
        {hint && <p className="truncate text-xs text-navy/50">{hint}</p>}
      </div>
    </div>
  )
}
