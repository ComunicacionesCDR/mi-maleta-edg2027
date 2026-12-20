import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'light'
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: ReactNode
  full?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-orange text-white shadow-lg shadow-orange/30 hover:bg-orange-600 active:shadow-md disabled:bg-orange/50 disabled:shadow-none',
  secondary: 'bg-royal text-white shadow-lg shadow-royal/25 hover:bg-royal-700 disabled:opacity-60',
  ghost: 'bg-transparent text-navy hover:bg-navy/5 disabled:opacity-50',
  danger: 'bg-red-600 text-white shadow-lg shadow-red-600/25 hover:bg-red-700 disabled:opacity-60',
  light: 'bg-white text-navy ring-1 ring-navy/10 hover:bg-sky-100 disabled:opacity-60',
}
const sizes = {
  sm: 'h-9 px-3 text-xs gap-1.5 rounded-xl',
  md: 'h-11 px-4 text-sm gap-2 rounded-2xl',
  lg: 'h-14 px-6 text-base gap-2.5 rounded-2xl',
}

export function Button({ variant = 'primary', size = 'md', loading, icon, full, className, children, disabled, ...rest }: Props) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      className={cn(
        'inline-flex select-none items-center justify-center font-bold tracking-wide transition-all duration-200 active:scale-[0.97]',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/40',
        variants[variant],
        sizes[size],
        full && 'w-full',
        className,
      )}
    >
      {loading ? <LoaderCircle className="size-5 animate-spin" /> : icon}
      {children}
    </button>
  )
}
