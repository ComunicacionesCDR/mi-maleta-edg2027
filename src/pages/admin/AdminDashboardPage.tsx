import { useEffect, useMemo, useState } from 'react'
import { CircleCheck, Clock3, Download, Gauge, LogOut, Search, TriangleAlert, Users, X } from 'lucide-react'
import { adminApi, type AdminUser } from '../../services'
import type { Participant } from '../../types'
import { useToast } from '../../context/ToastContext'
import { DEFAULT_ROLE, EVENT, requiredFor } from '../../data/checklist'
import { cn, normalizeName } from '../../lib/utils'
import { exportParticipantsCsv, statusOf } from '../../lib/csv'
import { Emblem } from '../../components/ui/Emblem'
import { Button } from '../../components/ui/Button'
import { DemoBanner } from '../../components/ui/DemoBanner'
import { EmptyState } from '../../components/ui/EmptyState'
import { SkeletonCard } from '../../components/ui/Loader'
import { StatCard } from '../../components/admin/StatCard'
import { ParticipantsTable, type SortKey } from '../../components/admin/ParticipantsTable'

type StatusFilter = 'todos' | 'completo' | 'incompleto' | 'en-progreso' | 'sin-iniciar'

export default function AdminDashboardPage({ admin }: { admin: AdminUser }) {
  const toast = useToast()
  const [list, setList] = useState<Participant[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('todos')
  const [sort, setSort] = useState<SortKey>('name')

  useEffect(
    () =>
      adminApi.subscribeParticipants(
        (l) => {
          setList(l)
          setError(null)
        },
        (e) => setError(e.message),
      ),
    [],
  )

  const stats = useMemo(() => {
    const l = list ?? []
    const complete = l.filter((p) => p.progress >= 100).length
    const avg = l.length ? Math.round(l.reduce((s, p) => s + p.progress, 0) / l.length) : 0
    const counts = new Map<string, number>()
    for (const p of l) {
      const done = new Set(p.completedItems)
      for (const i of requiredFor(p.role ?? DEFAULT_ROLE)) if (!done.has(i.id)) counts.set(i.label, (counts.get(i.label) ?? 0) + 1)
    }
    const missing = [...counts.entries()]
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
    return { total: l.length, complete, incomplete: l.length - complete, avg, missing }
  }, [list])

  const rows = useMemo(() => {
    const q = normalizeName(search)
    return (list ?? [])
      .filter((p) => !q || p.normalizedName.includes(q) || p.accessCode.toLowerCase().includes(q))
      .filter((p) => {
        const s = statusOf(p)
        if (status === 'todos') return true
        if (status === 'incompleto') return s !== 'completo'
        return s === status
      })
      .sort((a, b) =>
        sort === 'progress'
          ? b.progress - a.progress
          : sort === 'updated'
            ? (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0)
            : a.fullName.localeCompare(b.fullName, 'es'),
      )
  }, [list, search, status, sort])

  const filters: { id: StatusFilter; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'completo', label: 'Completos' },
    { id: 'incompleto', label: 'Incompletos' },
    { id: 'en-progreso', label: 'En progreso' },
    { id: 'sin-iniciar', label: 'Sin iniciar' },
  ]

  const onExport = () => {
    if (!rows.length) return toast.info('No hay registros para exportar con estos filtros.')
    exportParticipantsCsv(rows)
    toast.success(`Se exportaron ${rows.length} registros.`)
  }

  return (
    <div className="min-h-dvh bg-paper pb-12">
      <DemoBanner />
      <header className="bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <Emblem className="size-11" />
          <div className="min-w-0 flex-1">
            <p className="font-wide text-base text-orange sm:text-lg">Panel de directores</p>
            <p className="truncate text-xs text-white/60">{EVENT.name} · {admin.email}</p>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10" onClick={() => adminApi.logout()} icon={<LogOut className="size-4" />}>
            <span className="hidden sm:inline">Salir</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {error && (
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
            <TriangleAlert className="size-5 shrink-0" /> {error}
          </div>
        )}

        {/* Estadísticas */}
        {list === null ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <SkeletonCard key={i} />)}</div>
        ) : (
          <div className="grid animate-fade-up gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={<Users className="size-6" />} label="Participantes" value={stats.total} hint="registrados" accent="royal" />
            <StatCard icon={<CircleCheck className="size-6" />} label="Maleta al 100 %" value={stats.complete} hint={stats.total ? `${Math.round((stats.complete / stats.total) * 100)} % del total` : '—'} accent="orange" />
            <StatCard icon={<Clock3 className="size-6" />} label="Incompletos" value={stats.incomplete} hint="aún preparando" accent="sky" />
            <StatCard icon={<Gauge className="size-6" />} label="Promedio" value={`${stats.avg}%`} hint="de preparación" accent="navy" />
          </div>
        )}

        {list && stats.missing.length > 0 && (
          <section className="mt-4 rounded-3xl bg-royal p-5 text-white">
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/70">Lo que más falta por preparar</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {stats.missing.map((m) => (
                <li key={m.label} className="rounded-2xl bg-white/10 px-3 py-2">
                  <p className="font-wide text-xl text-orange">{m.count}</p>
                  <p className="text-[11px] font-semibold uppercase leading-snug">{m.label}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Herramientas */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-navy/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre o código…"
              className="h-12 w-full rounded-2xl bg-white pl-12 pr-10 font-semibold text-navy shadow-sm ring-1 ring-navy/10 focus:outline-none focus:ring-4 focus:ring-sky/40"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy/50 hover:bg-navy/5" aria-label="Limpiar búsqueda">
                <X className="size-4" />
              </button>
            )}
          </div>
          <Button onClick={onExport} icon={<Download className="size-4" />} className="h-12">
            Exportar a Excel (CSV)
          </Button>
        </div>
        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setStatus(f.id)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition',
                status === f.id ? 'bg-navy text-white' : 'bg-white text-navy/70 ring-1 ring-navy/10 hover:ring-royal',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs font-semibold text-navy/50">
          Mostrando {rows.length} de {list?.length ?? 0} participantes · se actualiza en tiempo real
        </p>

        <div className="mt-3">
          {list === null ? (
            <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-2xl bg-navy/10" />)}</div>
          ) : list.length === 0 ? (
            <EmptyState icon={<Users className="size-7" />} title="Aún no hay participantes" text="Cuando los guerreros abran su maleta aparecerán aquí automáticamente." />
          ) : rows.length === 0 ? (
            <EmptyState icon={<Search className="size-7" />} title="Sin resultados" text="Prueba con otro nombre o cambia el filtro." action={<Button size="sm" variant="light" onClick={() => { setSearch(''); setStatus('todos') }}>Limpiar filtros</Button>} />
          ) : (
            <ParticipantsTable rows={rows} sort={sort} onSort={setSort} />
          )}
        </div>
      </main>
    </div>
  )
}
