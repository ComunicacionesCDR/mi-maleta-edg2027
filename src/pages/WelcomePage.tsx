import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, KeyRound, Lock, UserRound } from 'lucide-react'
import { useParticipant } from '../context/ParticipantContext'
import { useToast } from '../context/ToastContext'
import { CATEGORIES, EVENT } from '../data/checklist'
import { firstName, normalizeName, validateFullName } from '../lib/utils'
import { Button } from '../components/ui/Button'
import { Emblem } from '../components/ui/Emblem'
import { Modal } from '../components/ui/Modal'
import { ProgressBar } from '../components/ui/ProgressBar'
import { DemoBanner } from '../components/ui/DemoBanner'
import { CategoryIcon } from '../components/checklist/CategoryIcon'
import { Countdown } from '../components/ui/Countdown'
import { WarriorBackground } from '../components/ui/WarriorBackground'

export default function WelcomePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { participant, loading, createParticipant, startFresh, recover } = useParticipant()

  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [conflictName, setConflictName] = useState<string | null>(null)
  const [recoverOpen, setRecoverOpen] = useState(false)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState<string | null>(null)

  const goToChecklist = (justCreated = false) => navigate('/mi-maleta', { state: { justCreated } })

  const create = async () => {
    setBusy(true)
    try {
      const p = await createParticipant(name)
      toast.success(`¡Bienvenido, ${firstName(p.fullName)}! Tu maleta está lista para llenarse.`)
      goToChecklist(true)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const err = validateFullName(name)
    setError(err)
    if (err || busy) return
    if (participant) {
      // Este dispositivo ya tiene una maleta.
      if (normalizeName(participant.fullName) === normalizeName(name)) return goToChecklist()
      return setConflictName(participant.fullName)
    }
    await create()
  }

  const onNewPerson = async () => {
    setBusy(true)
    try {
      await startFresh()
      setConflictName(null)
      const p = await createParticipant(name)
      toast.success(`¡Bienvenido, ${firstName(p.fullName)}!`)
      goToChecklist(true)
    } catch (e) {
      setError((e as Error).message)
      setConflictName(null)
    } finally {
      setBusy(false)
    }
  }

  const onRecover = async (e: FormEvent) => {
    e.preventDefault()
    setCodeError(null)
    setBusy(true)
    try {
      const p = await recover(code)
      setRecoverOpen(false)
      toast.success(`¡Maleta recuperada! Hola de nuevo, ${firstName(p.fullName)}.`)
      goToChecklist()
    } catch (err) {
      setCodeError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="isolate flex min-h-dvh flex-col bg-tactical">
      <WarriorBackground />
      <DemoBanner />
      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-5 pb-10 pt-8 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-14">
        {/* ---------- Héroe ---------- */}
        <section className="animate-fade-up text-center lg:text-left">
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center">
            <Emblem className="size-40 sm:size-48 lg:size-52" />
            <div>
              <span className="inline-block rounded-xl bg-navy px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm">
                Cosas que debo llevar en
              </span>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.25em] text-sky">{EVENT.org}</p>
            </div>
          </div>

          <h1 className="mt-5 font-wide text-[3.4rem] leading-[0.95] text-orange drop-shadow-[0_3px_0_rgba(48,71,95,0.15)] sm:text-7xl lg:text-8xl">
            Mi maleta
          </h1>
          <p className="mt-2 font-wide text-base text-navy sm:text-xl">Para Escuela de Guerreros 2027</p>

          <p className="mt-6 text-2xl font-extrabold text-royal sm:text-3xl">Todo listo para esta aventura</p>
          <p className="mx-auto mt-2 max-w-md text-base text-navy/75 lg:mx-0">
            Prepara tu equipaje y asegúrate de no olvidar nada.
          </p>

          <Countdown className="mx-auto mt-6 max-w-md lg:mx-0" />

          <ul className="mx-auto mt-6 hidden max-w-lg grid-cols-3 gap-2 lg:mx-0 lg:grid">
            {CATEGORIES.map((c) => (
              <li key={c.id} className="flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-left text-[11px] font-bold uppercase leading-tight text-navy shadow-sm ring-1 ring-navy/5">
                <CategoryIcon name={c.icon} className="size-4 shrink-0 text-orange" />
                {c.title}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Tarjeta de acceso ---------- */}
        <section className="animate-fade-up [animation-delay:120ms]">
          {!loading && participant && (
            <button
              onClick={() => goToChecklist()}
              className="group mb-4 flex w-full items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-lg shadow-navy/10 ring-2 ring-orange/40 transition hover:ring-orange"
            >
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-orange text-white">
                <UserRound className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-sky">Continuar mi maleta</p>
                <p className="truncate font-bold text-navy">{participant.fullName}</p>
                <ProgressBar value={participant.progress} thin className="mt-2" />
              </div>
              <span className="font-wide text-lg text-orange">{participant.progress}%</span>
              <ArrowRight className="size-5 text-navy/40 transition group-hover:translate-x-1 group-hover:text-orange" />
            </button>
          )}

          <form
            onSubmit={onSubmit}
            noValidate
            className="relative overflow-hidden rounded-[2rem] bg-royal p-6 text-white shadow-2xl shadow-royal/30 sm:p-8"
          >
            <div className="bg-stripes pointer-events-none absolute inset-0" />
            <div className="relative">
              <h2 className="font-wide text-xl sm:text-2xl">¿Quién eres, guerrero?</h2>
              <p className="mt-1 text-sm text-white/75">Escribe tu nombre y apellido para abrir tu checklist personal.</p>

              <label htmlFor="fullName" className="mt-6 block text-xs font-bold uppercase tracking-widest text-white/80">
                Nombre y apellido
              </label>
              <div className="relative mt-2">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-navy/40" />
                <input
                  id="fullName"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (error) setError(null)
                  }}
                  autoComplete="name"
                  autoCapitalize="words"
                  maxLength={60}
                  placeholder="Ej. María José López"
                  aria-invalid={!!error}
                  aria-describedby={error ? 'name-error' : undefined}
                  className="h-14 w-full rounded-2xl bg-white pl-12 pr-4 text-base font-semibold text-navy placeholder:font-medium placeholder:text-navy/35 focus:outline-none focus:ring-4 focus:ring-orange/60"
                />
              </div>
              {error && (
                <p id="name-error" className="mt-2 rounded-xl bg-white/15 px-3 py-2 text-sm font-semibold">
                  {error}
                </p>
              )}

              <Button type="submit" size="lg" full className="mt-5 font-wide text-sm" loading={busy} icon={!busy && <ArrowRight className="size-5" />}>
                Comenzar mi checklist
              </Button>

              <button
                type="button"
                onClick={() => setRecoverOpen(true)}
                className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-semibold text-white/85 underline-offset-4 hover:underline"
              >
                <KeyRound className="size-4" /> ¿Cambiaste de celular? Usa tu código
              </button>
            </div>
          </form>

          <p className="mt-4 flex items-start gap-2 px-2 text-xs text-navy/60">
            <Lock className="mt-0.5 size-3.5 shrink-0" />
            No necesitas crear cuenta. Tu maleta queda guardada de forma privada en este dispositivo y recibirás un código personal para recuperarla.
          </p>
        </section>
      </main>

      <footer className="px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <p className="mx-auto max-w-xl text-lg italic text-navy/80 sm:text-xl">“{EVENT.verse}”</p>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-navy/40">
          {EVENT.org} · {EVENT.name}
        </p>
        <Link to="/admin" className="mt-2 inline-block text-[11px] font-semibold text-navy/40 hover:text-royal">
          Acceso directores
        </Link>
      </footer>

      {/* Mismo dispositivo, otro nombre */}
      <Modal open={!!conflictName} onClose={() => setConflictName(null)} title="Este dispositivo ya tiene una maleta">
        <p className="text-sm leading-relaxed text-navy/75">
          Aquí está guardada la maleta de <strong className="text-navy">{conflictName}</strong>. Para no mezclar listas, elige una opción:
        </p>
        <div className="mt-5 grid gap-2">
          <Button size="lg" full onClick={() => goToChecklist()} disabled={busy}>
            Soy {conflictName ? firstName(conflictName) : ''}, continuar
          </Button>
          <Button variant="light" size="lg" full onClick={onNewPerson} loading={busy}>
            Soy otra persona, crear mi maleta
          </Button>
        </div>
        <p className="mt-4 rounded-2xl bg-orange-100 p-3 text-xs leading-relaxed text-navy/80">
          Si creas una maleta nueva, {conflictName ? firstName(conflictName) : 'la otra persona'} podrá volver a abrir la suya con su código personal (EDG-XXXX-XXXX).
        </p>
      </Modal>

      {/* Recuperar con código */}
      <Modal open={recoverOpen} onClose={() => setRecoverOpen(false)} title="Recuperar mi maleta">
        <form onSubmit={onRecover}>
          <p className="text-sm text-navy/75">Escribe el código personal que aparece en tu maleta. Tiene este formato: <strong>EDG-XXXX-XXXX</strong>.</p>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="EDG-____-____"
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            maxLength={14}
            className="mt-4 h-14 w-full rounded-2xl bg-sky-100 px-4 text-center font-mono text-xl font-bold tracking-[0.2em] text-royal placeholder:text-royal/30 focus:outline-none focus:ring-4 focus:ring-sky/40"
          />
          {codeError && <p className="mt-2 text-sm font-semibold text-red-600">{codeError}</p>}
          <Button type="submit" size="lg" full className="mt-4" loading={busy}>
            Recuperar maleta
          </Button>
          <p className="mt-3 text-xs text-navy/55">Al recuperarla, tu maleta se moverá a este dispositivo.</p>
        </form>
      </Modal>
    </div>
  )
}
