import { FlaskConical } from 'lucide-react'
import { IS_DEMO } from '../../services'

export function DemoBanner() {
  if (!IS_DEMO) return null
  return (
    <div className="flex items-center justify-center gap-2 bg-orange px-3 py-1.5 text-center text-[11px] font-bold uppercase tracking-wide text-white">
      <FlaskConical className="size-3.5 shrink-0" />
      Modo demo · los datos se guardan solo en este navegador. Configura Firebase en .env para producción.
    </div>
  )
}
