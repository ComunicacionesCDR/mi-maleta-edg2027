/**
 * Backend de DEMOSTRACIÓN (sin Firebase).
 * Guarda todo en localStorage de este navegador. Solo para pruebas:
 * en producción la app usa Firestore automáticamente al configurar .env.
 */
import type { Participant } from '../types'
import {
  computeProgress,
  generateAccessCode,
  generateParticipantId,
  normalizeAccessCode,
  normalizeName,
  tidyName,
} from '../lib/utils'
import { AppError, type AdminApi, type AdminUser, type ParticipantApi } from './types'

const DB_KEY = 'mi-maleta-demo-db'
const DEVICE_KEY = 'mi-maleta-demo-device'
const ADMIN_KEY = 'mi-maleta-demo-admin'

type Stored = Omit<Participant, 'createdAt' | 'updatedAt'> & { createdAt: string; updatedAt: string }
interface DemoDb {
  participants: Record<string, Stored>
  codes: Record<string, string>
}

// Almacenamiento seguro: si el navegador bloquea localStorage, se usa memoria.
const memory = new Map<string, string>()
const store = {
  getItem(k: string) {
    try {
      return localStorage.getItem(k)
    } catch {
      return memory.get(k) ?? null
    }
  },
  setItem(k: string, v: string) {
    try {
      localStorage.setItem(k, v)
    } catch {
      memory.set(k, v)
    }
  },
  removeItem(k: string) {
    try {
      localStorage.removeItem(k)
    } catch {
      memory.delete(k)
    }
  },
}

const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms))
const listeners = new Set<() => void>()

function load(): DemoDb {
  try {
    return JSON.parse(store.getItem(DB_KEY) ?? '') as DemoDb
  } catch {
    return { participants: {}, codes: {} }
  }
}
function save(db: DemoDb) {
  store.setItem(DB_KEY, JSON.stringify(db))
  listeners.forEach((l) => l())
}
function deviceId() {
  let id = store.getItem(DEVICE_KEY)
  if (!id) {
    id = generateParticipantId()
    store.setItem(DEVICE_KEY, id)
  }
  return id
}
const revive = (s: Stored): Participant => ({ ...s, role: s.role ?? null, createdAt: new Date(s.createdAt), updatedAt: new Date(s.updatedAt) })

export const demoParticipantApi: ParticipantApi = {
  async getCurrent() {
    await wait(250)
    const uid = deviceId()
    const found = Object.values(load().participants).find((p) => p.ownerUid === uid)
    return found ? revive(found) : null
  },
  async create(rawName) {
    await wait()
    const existing = await this.getCurrent()
    if (existing) return existing
    const db = load()
    const fullName = tidyName(rawName)
    const now = new Date().toISOString()
    const p: Stored = {
      participantId: generateParticipantId(),
      fullName,
      normalizedName: normalizeName(fullName),
      accessCode: generateAccessCode(),
      ownerUid: deviceId(),
      role: null,
      ...computeProgress([]),
      createdAt: now,
      updatedAt: now,
    }
    db.participants[p.participantId] = p
    db.codes[p.accessCode] = p.participantId
    save(db)
    return revive(p)
  },
  async startFresh() {
    store.removeItem(DEVICE_KEY)
  },
  async recover(raw) {
    await wait()
    const code = normalizeAccessCode(raw)
    if (!code) throw new AppError('El código debe tener el formato EDG-XXXX-XXXX.')
    const db = load()
    const pid = db.codes[code]
    if (!pid) throw new AppError('No encontramos ninguna maleta con ese código.')
    store.removeItem(DEVICE_KEY)
    db.participants[pid].ownerUid = deviceId()
    save(db)
    return revive(db.participants[pid])
  },
  async saveRole(pid, role) {
    await wait(200)
    const db = load()
    if (!db.participants[pid]) throw new AppError('No se encontró tu maleta.')
    db.participants[pid] = { ...db.participants[pid], role, ...computeProgress(db.participants[pid].completedItems, role) }
    save(db)
  },
  async saveProgress(pid, completed, role) {
    await wait(300)
    const db = load()
    if (!db.participants[pid]) throw new AppError('No se encontró tu maleta.')
    db.participants[pid] = { ...db.participants[pid], ...computeProgress(completed, role), updatedAt: new Date().toISOString() }
    save(db)
    return 'synced'
  },
}

const adminListeners = new Set<(a: AdminUser | null) => void>()
const currentAdmin = (): AdminUser | null =>
  store.getItem(ADMIN_KEY) ? { uid: 'demo', email: store.getItem(ADMIN_KEY)! } : null

export const demoAdminApi: AdminApi = {
  onAdminChange(cb) {
    adminListeners.add(cb)
    setTimeout(() => cb(currentAdmin()), 200)
    return () => adminListeners.delete(cb)
  },
  async login(email) {
    await wait()
    store.setItem(ADMIN_KEY, email || 'demo@edg2027.hn')
    const a = currentAdmin()!
    adminListeners.forEach((l) => l(a))
    return a
  },
  async loginWithGoogle() {
    return this.login('demo@gmail.com', '')
  },
  async logout() {
    store.removeItem(ADMIN_KEY)
    adminListeners.forEach((l) => l(null))
  },
  async resetPassword() {
    await wait()
  },
  subscribeParticipants(cb) {
    const emit = () => cb(Object.values(load().participants).map(revive))
    listeners.add(emit)
    const onStorage = (e: StorageEvent) => e.key === DB_KEY && emit()
    window.addEventListener('storage', onStorage)
    setTimeout(emit, 300)
    return () => {
      listeners.delete(emit)
      window.removeEventListener('storage', onStorage)
    }
  },
}
