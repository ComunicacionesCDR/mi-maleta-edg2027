import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { CalendarDays, Cloud, CloudOff, Image, ListTodo, LoaderCircle, LogOut, MoreVertical, RefreshCw, RotateCcw, TriangleAlert } from 'lucide-react'
import { useParticipant } from '../context/ParticipantContext'
import { useToast } from '../context/ToastContext'
import { categoriesFor, EVENT, itemsFor, ROLE_LABEL } from '../data/checklist'
import { cn, firstName } from '../lib/utils'
import type { SaveStatus } from '../types'
import { Emblem } from '../components/ui/Emblem'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { DemoBanner } from '../components/ui/DemoBanner'
import { FullScreenLoader } from '../components/ui/Loader'
import { EmptyState } from '../components/ui/EmptyState'
import { ProgressPanel } from '../components/checklist/ProgressPanel'
import { CategoryCard, type ItemFilter } from '../components/checklist/CategoryCard'
import { CompletionCelebration } from '../components/checklist/CompletionCelebration'
import { PendingSheet } from '../components/checklist/PendingSheet'
import { AccessCodeCard } from '../components/checklist/AccessCodeCard'
import { CategoryIcon } from '../components/checklist/CategoryIcon'
import { Countdown } from '../components/ui/Countdown'
import { WarriorBackground } from '../components/ui/WarriorBackground'


function SaveIndicator({ status }: { status: SaveStatus }) {
  const map = {
    idle: { icon: Cloud, text: 'Sincronizado', cls: 'text-white/60' },
    saving: { icon: LoaderCircle, text: 'Guardando…', cls: 'text-white/80 [&_svg]:animate-spin' },
    saved: { icon: Cloud, text: 'Guardado', cls: 'text-orange' },
    offline: { icon: CloudOff, text: 'Sin conexión', cls: 'text-sky-100' },
    error: { icon: TriangleAlert, text: 'Error al guardar', cls: 'text-red-300' },
  }[status]
  const Icon = map.icon
  return (
    <span className={cn('flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider', map.cls)} aria-live="polite">
      <Icon className="size-4" />
      <span className="hidden min-[380px]:inline">{map.text}</span>
    </span>
  )
}

export default function ChecklistPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const { participant, loading, loadError, completed, saveStatus, role, roleChosen, setRole, toggleItem, resetChecklist, startFresh, reload } = useParticipant()

  const [filter, setFilter] = useState<ItemFilter>('todos')
  const [menuOpen, setMenuOpen] = useState(false)
  const [pendingOpen, setPendingOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [poster, setPoster] = useState<null | 'infografia' | 'parabolica'>(null)
  const [busy, setBusy] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(!!(location.state as { justCreated?: boolean } | null)?.justCreated)

  // El aviso de bienvenida se muestra una sola vez: se borra del historial para que no reaparezca al recargar.
  useEffect(() => {
    if ((location.state as { justCreated?: boolean } | null)?.justCreated) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.pathname, location.state, navigate])

  const categories = useMemo(() => categoriesFor(role), [role])
  const roleItems = useMemo(() => itemsFor(role), [role])
  const stats = useMemo(() => {
    const required = roleItems.filter((i) => !i.optional)
    const optional = roleItems.filter((i) => i.optional)
    const done = required.filter((i) => completed.has(i.id)).length
    const total = required.length
    return {
      done,
      pending: total - done,
      progress: Math.round((done / total) * 100),
      optionalDone: optional.filter((i) => completed.has(i.id)).length,
      optionalTotal: optional.length,
      all: roleItems.length,
      allDone: roleItems.filter((i) => completed.has(i.id)).length,
    }
  }, [completed, roleItems])

  // Celebra solo cuando el participante llega al 100 % durante la sesión.
  const prevProgress = useRef<number | null>(null)
  useEffect(() => {
    if (loading) return
    if (prevProgress.current !== null && prevProgress.current < 100 && stats.progress === 100) setCelebrate(true)
    prevProgress.current = stats.progress
  }, [stats.progress, loading])

  if (loading) return <FullScreenLoader label="Abriendo tu maleta…" />
  if (loadError)
    return (
      <div className="grid min-h-dvh place-items-center bg-tactical p-6">
        <EmptyState
          icon={<CloudOff className="size-7" />}
          title="No pudimos abrir tu maleta"
          text={loadError}
          action={<Button onClick={() => reload()} icon={<RefreshCw className="size-4" />}>Reintentar</Button>}
        />
      </div>
    )
  if (!participant) return <Navigate to="/" replace />

  const onReset = async () => {
    setBusy(true)
    await resetChecklist()
    setBusy(false)
    setResetOpen(false)
    prevProgress.current = 0
    toast.info('Checklist reiniciado. ¡A empacar de nuevo!')
  }

  const onLeave = async () => {
    setBusy(true)
    await startFresh()
    setBusy(false)
    navigate('/', { replace: true })
  }

  const filters: { id: ItemFilter; label: string; count: number }[] = [
    { id: 'todos', label: 'Todos', count: stats.all },
    { id: 'pendientes', label: 'Pendientes', count: stats.all - stats.allDone },
    { id: 'listos', label: 'Listos', count: stats.allDone },
  ]

  return (
    <div className="isolate min-h-dvh bg-tactical pb-16">
      <WarriorBackground />
      <DemoBanner />

      {/* ---------- Encabezado ---------- */}
      <header className="sticky top-0 z-40 bg-navy/95 pt-[env(safe-area-inset-top)] text-white shadow-lg backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-4">
          <Emblem className="size-12" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="font-wide text-base text-orange">Mi maleta</p>
            <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">{EVENT.name}</p>
          </div>
          <SaveIndicator status={saveStatus} />
          <div className="relative">
            <button onClick={() => setMenuOpen((o) => !o)} className="grid size-10 place-items-center rounded-xl hover:bg-white/10" aria-label="Menú" aria-expanded={menuOpen}>
              <MoreVertical className="size-5" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-12 w-64 animate-fade-up overflow-hidden rounded-2xl bg-white py-2 text-navy shadow-2xl">
                  {[
                    { icon: ListTodo, label: 'Ver pendientes', on: () => setPendingOpen(true) },
                    { icon: Image, label: 'Ver infografía oficial', on: () => setPoster('infografia') },
                    { icon: CalendarDays, label: 'Ver calendario Parabólica', on: () => setPoster('parabolica') },
                    { icon: RotateCcw, label: 'Reiniciar checklist', on: () => setResetOpen(true) },
                    { icon: LogOut, label: 'Cambiar de participante', on: () => setLeaveOpen(true) },
                  ].map((m) => (
                    <button
                      key={m.label}
                      onClick={() => {
                        setMenuOpen(false)
                        m.on()
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold hover:bg-sky-100"
                    >
                      <m.icon className="size-4 text-royal" /> {m.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
        {/* ---------- Saludo + progreso ---------- */}
        <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div className="animate-fade-up">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-sky">Checklist personal</p>
            <h1 className="mt-1 font-wide text-3xl leading-tight text-royal sm:text-4xl">
              ¡Hola, <span className="text-orange">{firstName(participant.fullName)}</span>!
            </h1>
            <p className="mt-1 text-sm font-semibold text-navy/70">{participant.fullName}</p>
            <p className="mt-3 text-sm text-navy/75">
              {stats.progress === 100
                ? '¡Tu maleta está lista! Revisa una vez más antes de salir.'
                : stats.progress >= 50
                  ? '¡Vas muy bien! Sigue marcando lo que ya tienes listo.'
                  : 'Marca cada artículo a medida que lo vayas guardando en tu maleta.'}
            </p>
            <Countdown variant="card" className="mt-4" />
            <div className="mt-3">
              <AccessCodeCard code={participant.accessCode} compact />
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:80ms]">
            <ProgressPanel
              progress={stats.progress}
              done={stats.done}
              pending={stats.pending}
              optionalDone={stats.optionalDone}
              optionalTotal={stats.optionalTotal}
              onShowPending={() => setPendingOpen(true)}
            />
          </div>
        </div>

        {/* ---------- Accesos rápidos a categorías ---------- */}
        <nav className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" aria-label="Categorías">
          {categories.map((c) => {
            const done = c.items.filter((i) => completed.has(i.id)).length
            const full = done === c.items.length
            return (
              <a
                key={c.id}
                href={`#cat-${c.id}`}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold uppercase tracking-wide shadow-sm ring-1 transition',
                  full ? 'bg-orange text-white ring-orange' : 'bg-white text-navy ring-navy/10 hover:ring-royal',
                )}
              >
                <CategoryIcon name={c.icon} className="size-4" />
                {c.titleByRole?.[role] ?? c.title}
                <span className={cn('rounded-full px-1.5', full ? 'bg-white/25' : 'bg-sky-100 text-royal')}>
                  {done}/{c.items.length}
                </span>
              </a>
            )
          })}
        </nav>

        {/* ---------- Filtros ---------- */}
        <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 -mx-4 mt-3 bg-paper/90 px-4 py-3 backdrop-blur">
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-white p-1 shadow-sm ring-1 ring-navy/10">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'flex h-10 items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wide transition',
                  filter === f.id ? 'bg-royal text-white shadow' : 'text-navy/60 hover:bg-sky-100',
                )}
              >
                {f.label}
                <span className={cn('rounded-full px-1.5 text-[10px]', filter === f.id ? 'bg-orange' : 'bg-navy/10')}>{f.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Categorías ---------- */}
        {(() => {
          const card = (c: (typeof categories)[number], i: number) => (
            <CategoryCard key={c.id} category={c} completed={completed} filter={filter} onToggle={toggleItem} index={i} role={role} roleChosen={roleChosen} onRoleChange={setRole} />
          )
          // Después de las camisas: "Material para talleres" va sola a un lado y las demás apiladas al otro.
          const STACK = ['papeles', 'no-olvidar', 'logistica']
          const head = categories.filter((c) => !STACK.includes(c.id) && c.id !== 'talleres')
          const stack = categories.filter((c) => STACK.includes(c.id))
          const solo = categories.filter((c) => c.id === 'talleres')
          const cut = head.length
          return (
            <>
              <div className="mt-2 grid gap-5 lg:grid-flow-row-dense lg:grid-cols-2">
                {head.map((c, i) => card(c, i))}
              </div>
              <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:items-start">
                <div className="flex flex-col gap-5">{stack.map((c, i) => card(c, cut + i))}</div>
                <div className="flex flex-col gap-5 lg:sticky lg:top-24">{solo.map((c, i) => card(c, cut + stack.length + i))}</div>
              </div>
            </>
          )
        })()}
        {filter === 'listos' && stats.allDone === 0 && (
          <EmptyState
            icon={<ListTodo className="size-7" />}
            title="Aún no has marcado nada"
            text="Cuando guardes un artículo en tu maleta, márcalo y aparecerá aquí."
            action={<Button size="sm" onClick={() => setFilter('todos')}>Ver toda la lista</Button>}
          />
        )}

        <p className="mx-auto mt-10 max-w-lg text-center text-lg italic text-navy/75">“{EVENT.verse}”</p>
        <p className="mt-2 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-navy/40">{EVENT.org}</p>
      </main>

      {/* ---------- Modales ---------- */}
      <PendingSheet open={pendingOpen} onClose={() => setPendingOpen(false)} completed={completed} onToggle={toggleItem} role={role} />
      <CompletionCelebration open={celebrate} onClose={() => setCelebrate(false)} name={firstName(participant.fullName)} />

      <ConfirmDialog
        open={resetOpen}
        title="¿Reiniciar tu checklist?"
        message="Se desmarcarán todos los artículos y tu progreso volverá a 0 %. Esta acción no se puede deshacer."
        confirmLabel="Sí, reiniciar"
        danger
        loading={busy}
        onConfirm={onReset}
        onCancel={() => setResetOpen(false)}
      />
      <ConfirmDialog
        open={leaveOpen}
        title="¿Cambiar de participante?"
        message={
          <>
            Tu maleta quedará guardada. Para volver a abrirla en este u otro dispositivo necesitarás tu código:
            <strong className="mt-2 block font-mono text-lg text-royal">{participant.accessCode}</strong>
          </>
        }
        confirmLabel="Ya anoté mi código, salir"
        loading={busy}
        onConfirm={onLeave}
        onCancel={() => setLeaveOpen(false)}
      />

      <Modal open={welcomeOpen} onClose={() => setWelcomeOpen(false)} title="¡Tu maleta está creada!">
        <p className="text-sm leading-relaxed text-navy/75">
          Todo lo que marques se guarda automáticamente. Este es tu <strong>código personal</strong>: anótalo o tómale captura. Lo necesitarás si cambias de celular.
        </p>
        <div className="mt-4">
          <AccessCodeCard code={participant.accessCode} />
        </div>
        <Button size="lg" full className="mt-5" onClick={() => setWelcomeOpen(false)}>
          ¡Empezar a empacar!
        </Button>
      </Modal>

      <Modal open={!!poster} onClose={() => setPoster(null)} title={poster === 'parabolica' ? `Calendario Parabólica ${role === 'lider' ? 'Líderes' : 'Alumnos'}` : 'Infografía oficial'} className="sm:max-w-lg">
        {poster === 'parabolica' ? (
          <img src={`${import.meta.env.BASE_URL}${categories.find((c) => c.posterByRole)?.posterByRole?.[role] ?? ''}`} alt={`Calendario de camisas Parabólica para ${ROLE_LABEL[role]}, Escuela de Guerreros 2027`} className="w-full rounded-2xl" />
        ) : (
          <img src={`${import.meta.env.BASE_URL}infografia-mi-maleta.jpg`} alt="Infografía: Cosas que debo llevar en mi maleta para Escuela de Guerreros 2027" className="w-full rounded-2xl" />
        )}
      </Modal>
    </div>
  )
}
