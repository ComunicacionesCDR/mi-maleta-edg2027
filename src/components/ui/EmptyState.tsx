import type { ReactNode } from 'react'

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-navy/15 bg-white/60 px-6 py-10 text-center">
      <div className="mb-3 grid size-14 place-items-center rounded-2xl bg-sky-100 text-royal">{icon}</div>
      <h3 className="font-wide text-base text-navy">{title}</h3>
      {text && <p className="mt-1 max-w-xs text-sm text-navy/65">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
