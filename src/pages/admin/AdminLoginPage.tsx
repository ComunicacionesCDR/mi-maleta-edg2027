import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, Copy, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'
import { adminApi, AppError, IS_DEMO } from '../../services'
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
  const [errorDetail, setErrorDetail] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [showEmail, setShowEmail] = useState(false)

  const showError = (err: unknown) => {
    setError((err as Error).message)
    setErrorDetail(err instanceof AppError ? (err.detail ?? null) : null)
  }

  const onGoogle = async () => {
    setError(null)
    setErrorDetail(null)
    setBusy(true)
    try {
      await adminApi.loginWithGoogle()
      toast.success('Bienvenido al panel de directores')
    } catch (err) {
      showError(err)
    } finally {
      setBusy(false)
    }
  }

  const copyDetail = async () => {
    if (!errorDetail) return
    try {
      await navigator.clipboard.writeText(errorDetail)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* el ID sigue visible para copiarlo a mano */
    }
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setErrorDetail(null)
    if (!IS_DEMO && (!email.includes('@') || password.length < 6)) return setError('Escribe tu correo y contraseña.')
    setBusy(true)
    try {
      await adminApi.login(email, password)
      toast.success('Bienvenido al panel de directores')
    } catch (err) {
      showError(err)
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
            <button
              type="button"
              onClick={onGoogle}
              disabled={busy}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-white text-base font-bold text-navy shadow-sm ring-2 ring-navy/10 transition hover:ring-royal active:scale-[0.98] disabled:opacity-60"
            >
              <svg viewBox="0 0 48 48" className="size-6" aria-hidden>
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
              </svg>
              Entrar con Google
            </button>

            {error && (
              <div className="mt-4 rounded-xl bg-red-50 px-3 py-3 text-sm font-semibold text-red-600">
                <p>{error}</p>
                {errorDetail && (
                  <div className="mt-2 flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 ring-1 ring-red-200">
                    <code className="min-w-0 flex-1 break-all font-mono text-xs text-navy">{errorDetail}</code>
                    <button type="button" onClick={copyDetail} className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-100 text-royal" aria-label="Copiar ID">
                      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    </button>
                  </div>
                )}
              </div>
            )}

            {!showEmail ? (
              <button type="button" onClick={() => setShowEmail(true)} className="mt-4 w-full text-center text-xs font-semibold text-royal hover:underline">
                Entrar con correo y contraseña
              </button>
            ) : (
              <div className="mt-5 border-t border-navy/10 pt-5">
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
                <Button type="submit" variant="secondary" size="lg" full className="mt-5" loading={busy}>
                  Entrar al panel
                </Button>
                {!IS_DEMO && (
                  <button type="button" onClick={onReset} className="mt-3 w-full text-center text-xs font-semibold text-royal hover:underline">
                    Olvidé mi contraseña
                  </button>
                )}
              </div>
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
