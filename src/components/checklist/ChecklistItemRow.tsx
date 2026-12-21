import { memo } from 'react'
import { Check } from 'lucide-react'
import type { ChecklistItem } from '../../types'
import { cn } from '../../lib/utils'

interface Props {
  item: ChecklistItem
  checked: boolean
  onToggle: (id: string) => void
}

export const ChecklistItemRow = memo(function ChecklistItemRow({ item, checked, onToggle }: Props) {
  return (
    <li>
      <label
        className={cn(
          'group flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 transition-all duration-200',
          'bg-white/10 hover:bg-white/15 active:scale-[0.99]',
          checked && 'bg-white/5',
        )}
      >
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={() => onToggle(item.id)} />
        <span
          className={cn(
            'grid size-7 shrink-0 place-items-center rounded-lg border-2 transition-all duration-200',
            'peer-focus-visible:ring-4 peer-focus-visible:ring-orange/50',
            checked ? 'border-orange bg-orange' : 'border-white/70 bg-white/5 group-hover:border-white',
          )}
        >
          {checked && <Check className="size-5 animate-pop text-white" strokeWidth={3.5} />}
        </span>
        {item.image && (
          <img
            src={`${import.meta.env.BASE_URL}${item.image}`}
            alt=""
            loading="lazy"
            className={cn('size-14 shrink-0 rounded-xl bg-white object-cover transition', checked && 'opacity-60')}
          />
        )}
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              'block text-[0.92rem] font-semibold uppercase leading-snug tracking-wide transition-colors',
              checked ? 'text-white/55 line-through decoration-orange decoration-2' : 'text-white',
            )}
          >
            {item.label}
          </span>
          {(item.tag || item.note) && (
            <span className="mt-1 flex flex-wrap items-center gap-1.5">
              {item.tag && (
                <span className="rounded-md bg-orange px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white shadow-sm">
                  {item.tag}
                </span>
              )}
              {item.note && (
                <span className="text-[11px] font-semibold text-white/85">
                  {item.image ? `Se usa: ${item.note}` : item.note}
                </span>
              )}
            </span>
          )}
        </span>
      </label>
    </li>
  )
})
