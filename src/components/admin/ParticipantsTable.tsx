import { Fragment, useState } from 'react'
import { ArrowDownUp, ChevronDown } from 'lucide-react'
import type { Participant } from '../../types'
import { cn, formatDateTime } from '../../lib/utils'
import { pendingLabels, STATUS_LABEL, statusOf } from '../../lib/csv'
import { ROLE_LABEL } from '../../data/checklist'
import { ProgressBar } from '../ui/ProgressBar'

export type SortKey = 'name' | 'progress' | 'updated'

const statusCls = {
  completo: 'bg-orange text-white',
  'en-progreso': 'bg-sky-100 text-royal',
  'sin-iniciar': 'bg-navy/10 text-navy/70',
}

function StatusBadge({ p }: { p: Participant }) {
  const s = statusOf(p)
  return <span className={cn('whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider', statusCls[s])}>{STATUS_LABEL[s]}</span>
}

function RoleTag({ p }: { p: Participant }) {
  if (!p.role) return null
  return (
    <span className={cn('ml-2 rounded-md px-1.5 py-0.5 align-middle text-[10px] font-extrabold uppercase tracking-wider', p.role === 'lider' ? 'bg-royal text-white' : 'bg-sky-100 text-royal')}>
      {ROLE_LABEL[p.role]}
    </span>
  )
}

function PendingList({ p }: { p: Participant }) {
  const pending = pendingLabels(p)
  if (!pending.length) return <p className="text-sm font-semibold text-orange">¡No tiene artículos pendientes!</p>
  return (
    <ul className="flex flex-wrap gap-1.5">
      {pending.map((l) => (
        <li key={l} className="rounded-lg bg-paper px-2 py-1 text-[11px] font-semibold uppercase text-navy/80 ring-1 ring-navy/10">{l}</li>
      ))}
    </ul>
  )
}

interface Props {
  rows: Participant[]
  sort: SortKey
  onSort: (k: SortKey) => void
}

export function ParticipantsTable({ rows, sort, onSort }: Props) {
  const [open, setOpen] = useState<string | null>(null)
  const toggle = (id: string) => setOpen((o) => (o === id ? null : id))

  const SortBtn = ({ k, children }: { k: SortKey; children: string }) => (
    <button onClick={() => onSort(k)} className={cn('inline-flex items-center gap-1 uppercase', sort === k && 'text-royal')}>
      {children} <ArrowDownUp className="size-3" />
    </button>
  )

  return (
    <>
      {/* Escritorio */}
      <div className="hidden overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy/5 md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy/[0.04] text-[11px] font-extrabold tracking-wider text-navy/55">
            <tr>
              <th className="px-5 py-3"><SortBtn k="name">Participante</SortBtn></th>
              <th className="px-3 py-3 w-56"><SortBtn k="progress">Progreso</SortBtn></th>
              <th className="px-3 py-3 uppercase">Estado</th>
              <th className="px-3 py-3 uppercase">Pendientes</th>
              <th className="px-5 py-3"><SortBtn k="updated">Actualizado</SortBtn></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const pending = pendingLabels(p).length
              const isOpen = open === p.participantId
              return (
                <Fragment key={p.participantId}>
                  <tr onClick={() => toggle(p.participantId)} className={cn('cursor-pointer border-t border-navy/5 transition hover:bg-sky-100/50', isOpen && 'bg-sky-100/50')}>
                    <td className="px-5 py-3">
                      <p className="font-bold text-navy">
                        {p.fullName}
                        <RoleTag p={p} />
                      </p>
                      <p className="font-mono text-[11px] text-navy/45">{p.accessCode}</p>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <ProgressBar value={p.progress} thin className="h-2" />
                        <span className="w-10 text-right font-bold text-navy">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-3"><StatusBadge p={p} /></td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-navy">
                        {pending} <ChevronDown className={cn('size-4 text-navy/40 transition', isOpen && 'rotate-180')} />
                      </span>
                    </td>
                    <td className="px-5 py-3 text-xs text-navy/60">{formatDateTime(p.updatedAt)}</td>
                  </tr>
                  {isOpen && (
                    <tr className="bg-sky-100/30">
                      <td colSpan={5} className="px-5 pb-4 pt-1">
                        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-navy/50">Artículos pendientes</p>
                        <PendingList p={p} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Móvil */}
      <ul className="space-y-3 md:hidden">
        {rows.map((p) => {
          const isOpen = open === p.participantId
          return (
            <li key={p.participantId} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
              <button onClick={() => toggle(p.participantId)} className="w-full text-left">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-navy">
                      {p.fullName}
                      <RoleTag p={p} />
                    </p>
                    <p className="font-mono text-[11px] text-navy/45">{p.accessCode} · {formatDateTime(p.updatedAt)}</p>
                  </div>
                  <StatusBadge p={p} />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={p.progress} thin className="h-2" />
                  <span className="font-bold text-navy">{p.progress}%</span>
                </div>
                <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-royal">
                  {pendingLabels(p).length} pendientes <ChevronDown className={cn('size-4 transition', isOpen && 'rotate-180')} />
                </p>
              </button>
              {isOpen && <div className="mt-3 border-t border-navy/5 pt-3"><PendingList p={p} /></div>}
            </li>
          )
        })}
      </ul>
    </>
  )
}
