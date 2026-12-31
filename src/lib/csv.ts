import type { Participant } from '../types'
import { DEFAULT_ROLE, requiredFor, ROLE_LABEL } from '../data/checklist'

export function pendingLabels(p: Participant) {
  const done = new Set(p.completedItems)
  return requiredFor(p.role ?? DEFAULT_ROLE).filter((i) => !done.has(i.id)).map((i) => i.label)
}

export function statusOf(p: Participant): 'completo' | 'en-progreso' | 'sin-iniciar' {
  if (p.progress >= 100) return 'completo'
  if (p.progress > 0) return 'en-progreso'
  return 'sin-iniciar'
}

export const STATUS_LABEL = { completo: 'Completo', 'en-progreso': 'En progreso', 'sin-iniciar': 'Sin iniciar' } as const

const esc = (v: string | number) => {
  const s = String(v)
  return /[";\n,]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
const fmt = (d: Date | null) => (d ? d.toLocaleString('es-HN') : '')

/** CSV con separador ";" y BOM UTF-8 para que Excel lo abra con tildes correctas. */
export function exportParticipantsCsv(list: Participant[]) {
  const header = ['Nombre', 'Rol', 'Código', 'Estado', 'Progreso (%)', 'Preparados', 'Pendientes', 'Artículos pendientes', 'Registrado', 'Última actualización']
  const rows = list.map((p) => {
    const pending = pendingLabels(p)
    return [p.fullName, p.role ? ROLE_LABEL[p.role] : 'Sin elegir', p.accessCode, STATUS_LABEL[statusOf(p)], p.progress, p.completedCount, pending.length, pending.join(' | '), fmt(p.createdAt), fmt(p.updatedAt)]
  })
  const csv = '\uFEFF' + ['sep=;', ...[header, ...rows].map((r) => r.map(esc).join(';'))].join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `mi-maleta-edg2027-participantes-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
