import { cn } from '../../lib/utils'

export function ProgressBar({ value, className, tone = 'orange', thin }: { value: number; className?: string; tone?: 'orange' | 'white'; thin?: boolean }) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div
      className={cn('relative w-full overflow-hidden rounded-full', thin ? 'h-1.5' : 'h-3.5', tone === 'white' ? 'bg-white/20' : 'bg-navy/10', className)}
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-out', tone === 'white' ? 'bg-white' : 'bg-orange')}
        style={{ width: `${v}%` }}
      >
        {!thin && v > 0 && v < 100 && <div className="progress-shine h-full w-full animate-shimmer" />}
      </div>
    </div>
  )
}
