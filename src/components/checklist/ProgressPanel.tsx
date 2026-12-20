import { CircleCheck, Clock3 } from 'lucide-react'
import { ProgressRing } from '../ui/ProgressRing'
import { ProgressBar } from '../ui/ProgressBar'

interface Props {
  progress: number
  done: number
  pending: number
  optionalDone: number
  optionalTotal: number
  onShowPending: () => void
}

export function ProgressPanel({ progress, done, pending, optionalDone, optionalTotal, onShowPending }: Props) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-navy p-5 text-white shadow-2xl shadow-navy/30 sm:p-6">
      <div className="bg-stripes pointer-events-none absolute inset-0" />
      <div className="relative flex items-center gap-5">
        <ProgressRing value={progress} />
        <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-2.5">
            <CircleCheck className="size-6 shrink-0 text-orange" />
            <div>
              <p className="font-wide text-xl leading-none">{done}</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Preparados</p>
            </div>
          </div>
          <button onClick={onShowPending} className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-2.5 text-left transition hover:bg-white/20">
            <Clock3 className="size-6 shrink-0 text-sky-100" />
            <div>
              <p className="font-wide text-xl leading-none">{pending}</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Pendientes ›</p>
            </div>
          </button>
        </div>
      </div>
      <div className="relative mt-5">
        <div className="mb-2 flex justify-between text-[11px] font-bold uppercase tracking-wider text-white/70">
          <span>Preparación de tu maleta</span>
          <span className="text-orange">{progress}%</span>
        </div>
        <ProgressBar value={progress} className="bg-white/15" />
        <p className="mt-3 text-[11px] text-white/60">
          El porcentaje cuenta los artículos necesarios. Logística (opcional): {optionalDone}/{optionalTotal}.
        </p>
      </div>
    </section>
  )
}
