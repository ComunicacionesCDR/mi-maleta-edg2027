import { Emblem } from './Emblem'

export function FullScreenLoader({ label = 'Cargando…' }: { label?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-tactical">
      <div className="flex flex-col items-center gap-4">
        <Emblem className="size-24 animate-pulse" />
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-navy/60">{label}</p>
      </div>
    </div>
  )
}

export function SkeletonCard() {
  return <div className="h-40 animate-pulse rounded-3xl bg-navy/10" />
}
