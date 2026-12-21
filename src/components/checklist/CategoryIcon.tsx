import { CalendarDays, Drama, FileText, PencilRuler, ShieldAlert, Shirt, ShowerHead } from 'lucide-react'
import type { CategoryIcon as IconName } from '../../types'

const MAP = { shirt: Shirt, calendar: CalendarDays, shower: ShowerHead, papers: FileText, alert: ShieldAlert, drama: Drama, workshop: PencilRuler }

export function CategoryIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = MAP[name]
  return <Icon className={className} strokeWidth={2.2} />
}
