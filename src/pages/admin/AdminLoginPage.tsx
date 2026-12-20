import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'
import { adminApi, IS_DEMO } from '../../services'
import { useToast } from '../../context/ToastContext'
import { Button } from '../../components/ui/Button'
import { Emblem } from '../../components/ui/Emblem'
import { DemoBanner } from '../../components/ui/DemoBanner'

export default function AdminLoginPage() {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!IS_DEMO && (!email.includes('@') || password.length < 6)) return setError('Escribe tu correo y contraseña.')
    setBusy(true)
    try {
      await adminApi.login(email, password)
      toast.success('Bienvenido al panel de directores')
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const onReset = async () => {
    if (!email.includes('@')) return setError('Escribe tu correo para enviarte el enlace.')
    try {
      await adminApi.resetPassword(email)
      toast.success('Te enviamos un correo para restablecer tu contraseña.')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-navy-900">
      <DemoBanner />
      <div className="flex flex-1 items-center justify-center p-5">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="mb-6 flex flex-col items-center text-center text-white">
            <Emblem className="size-20" />
            <p className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-sky">
              <ShieldCheck className="size-4" /> Acceso privado
            </p>
            <h1 className="mt-1 font-wide text-2xl">Panel de directores</h1>
            <p className="mt-1 text-sm text-white/60">Escuela de Guerreros 2027</p>
          </div>
          <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-6 shadow-2xl">
            {IS_DEMO && (
              <p className="mb-4 rounded-xl bg-orange-100 p-3 text-xs font-semibold text-navy">
                Modo demo: puedes entrar con cualquier correo. Con Firebase configurado se exige una cuenta de director.
              </p>
            )}
            <label className="text-xs font-bold uppercase tracking-wider text-navy/60" htmlFor="email">Correo</label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy/40" />
              <input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 w-full rounded-xl bg-paper pl-10 pr-3 font-semibold text-navy focus:outline-none focus:ring-4 focus:ring-sky/40" />
            </div>
            <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-navy/60" htmlFor="password">Contraseña</label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy/40" />
              <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 w-full rounded-xl bg-paper pl-10 pr-11 font-semibold text-navy focus:outline-none focus:ring-4 focus:ring-sky/40" />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-navy/50" aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">{error}</p>}
            <Button type="submit" variant="secondary" size="lg" full className="mt-5" loading={busy}>
              Entrar al panel
            </Button>
            {!IS_DEMO && (
              <button type="button" onClick={onReset} className="mt-3 w-full text-center text-xs font-semibold text-royal hover:underline">
                Olvidé mi contraseña
              </button>
            )}
          </form>
          <Link to="/" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> Volver a MI MALETA
          </Link>
        </div>
      </div>
    </div>
  )
}
