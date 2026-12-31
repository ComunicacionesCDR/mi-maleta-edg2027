import { DEFAULT_ROLE, requiredFor, VALID_IDS } from '../data/checklist'
import type { Role } from '../types'

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

/** "  maría  JOSÉ  " -> "maria jose" (para comparar nombres sin importar tildes/mayúsculas) */
export function normalizeName(name: string) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/** Limpia espacios y capitaliza: "maria  jose lopez" -> "Maria Jose Lopez" */
export function tidyName(name: string) {
  return name
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((w) => (w ? w.charAt(0).toLocaleUpperCase('es') + w.slice(1).toLocaleLowerCase('es') : w))
    .join(' ')
}

export function validateFullName(raw: string): string | null {
  const name = raw.replace(/\s+/g, ' ').trim()
  if (!name) return 'Escribe tu nombre y apellido.'
  if (name.length < 5) return 'El nombre es muy corto.'
  if (name.length > 60) return 'El nombre es muy largo (máximo 60 caracteres).'
  if (!/^[\p{L}\s'.-]+$/u.test(name)) return 'Usa solo letras y espacios.'
  if (name.split(' ').length < 2) return 'Escribe tu nombre y al menos un apellido.'
  return null
}

// Alfabeto sin caracteres confusos (sin 0/O, 1/I/L)
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'

function randomFrom(alphabet: string, length: number) {
  const bytes = new Uint32Array(length)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('')
}

/** Código privado de acceso: EDG-XXXX-XXXX (≈40 bits de entropía) */
export function generateAccessCode() {
  return `EDG-${randomFrom(ALPHABET, 4)}-${randomFrom(ALPHABET, 4)}`
}

export function normalizeAccessCode(raw: string) {
  const clean = raw.toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/^EDG/, '')
  if (clean.length !== 8) return null
  if ([...clean].some((c) => !ALPHABET.includes(c))) return null
  return `EDG-${clean.slice(0, 4)}-${clean.slice(4)}`
}

/** ID interno único e impredecible del participante */
export function generateParticipantId() {
  return crypto.randomUUID ? crypto.randomUUID() : `p-${Date.now()}-${randomFrom(ALPHABET, 12)}`
}

export function computeProgress(completed: string[], role: Role | null = DEFAULT_ROLE) {
  const valid = [...new Set(completed.filter((id) => VALID_IDS.has(id)))]
  const required = new Set(requiredFor(role ?? DEFAULT_ROLE).map((i) => i.id))
  const requiredDone = valid.filter((id) => required.has(id)).length
  const total = required.size
  return {
    completedItems: valid,
    completedCount: requiredDone,
    totalItems: total,
    progress: total ? Math.round((requiredDone / total) * 100) : 0,
  }
}

export function firstName(fullName: string) {
  return fullName.split(' ')[0] ?? fullName
}

export function formatDateTime(d: Date | null) {
  if (!d) return '—'
  return d.toLocaleString('es-HN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}
