import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'
import { Button } from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="grid min-h-dvh place-items-center bg-tactical p-6">
      <EmptyState
        icon={<Compass className="size-7" />}
        title="Ruta no encontrada"
        text="Esta página no existe. Regresa al inicio para preparar tu maleta."
        action={<Link to="/"><Button>Ir al inicio</Button></Link>}
      />
    </div>
  )
}
