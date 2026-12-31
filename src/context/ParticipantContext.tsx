import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { participantApi } from '../services'
import type { Participant, Role, SaveStatus } from '../types'
import { DEFAULT_ROLE } from '../data/checklist'
import { computeProgress } from '../lib/utils'
import { useToast } from './ToastContext'

interface ParticipantState {
  participant: Participant | null
  loading: boolean
  loadError: string | null
  completed: Set<string>
  saveStatus: SaveStatus
  /** Rol actual (alumno por defecto mientras no elija). */
  role: Role
  /** true si el participante ya eligió su rol */
  roleChosen: boolean
  setRole: (role: Role) => Promise<void>
  toggleItem: (id: string) => void
  resetChecklist: () => Promise<void>
  createParticipant: (fullName: string) => Promise<Participant>
  recover: (code: string) => Promise<Participant>
  startFresh: () => Promise<void>
  reload: () => Promise<void>
}

const Ctx = createContext<ParticipantState | null>(null)
const SAVE_DELAY = 700

export function ParticipantProvider({ children }: { children: ReactNode }) {
  const toast = useToast()
  const [participant, setParticipant] = useState<Participant | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const [role, setRoleState] = useState<Role | null>(null)
  const roleRef = useRef<Role | null>(null)

  const timer = useRef<number | undefined>(undefined)
  const latest = useRef<Set<string>>(new Set())
  const pidRef = useRef<string | null>(null)

  const adopt = useCallback((p: Participant | null) => {
    setParticipant(p)
    pidRef.current = p?.participantId ?? null
    roleRef.current = p?.role ?? null
    setRoleState(p?.role ?? null)
    const set = new Set(p?.completedItems ?? [])
    latest.current = set
    setCompleted(set)
  }, [])

  const reload = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      adopt(await participantApi.getCurrent())
    } catch (e) {
      setLoadError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [adopt])

  useEffect(() => {
    void reload()
  }, [reload])

  const flush = useCallback(async () => {
    const pid = pidRef.current
    if (!pid) return
    const items = [...latest.current]
    setSaveStatus('saving')
    try {
      const result = await participantApi.saveProgress(pid, items, roleRef.current)
      // Solo actualiza si no hubo cambios mientras se guardaba.
      if ([...latest.current].join() === items.join()) {
        const stats = computeProgress(items, roleRef.current)
        setParticipant((p) => (p ? { ...p, ...stats, updatedAt: new Date() } : p))
        if (result === 'queued') {
          setSaveStatus('offline')
          toast.info('Sin conexión: tu progreso se sincronizará al volver el internet.', 'save')
        } else {
          setSaveStatus('saved')
          toast.success('Progreso guardado', 'save')
        }
      }
    } catch (e) {
      setSaveStatus('error')
      toast.error((e as Error).message || 'No se pudo guardar. Inténtalo de nuevo.', 'save')
    }
  }, [toast])

  // Guarda pendientes si el participante cierra o cambia de pestaña.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden' && timer.current) {
        window.clearTimeout(timer.current)
        timer.current = undefined
        void flush()
      }
    }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [flush])

  const toggleItem = useCallback(
    (id: string) => {
      const next = new Set(latest.current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      latest.current = next
      setCompleted(next)
      setSaveStatus('saving')
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => {
        timer.current = undefined
        void flush()
      }, SAVE_DELAY)
    },
    [flush],
  )

  const setRole = useCallback(
    async (next: Role) => {
      const pid = pidRef.current
      if (!pid || roleRef.current === next) return
      const prev = roleRef.current
      roleRef.current = next
      setRoleState(next)
      setParticipant((p) => (p ? { ...p, role: next, ...computeProgress([...latest.current], next) } : p))
      try {
        await participantApi.saveRole(pid, next)
        toast.success(next === 'lider' ? 'Listo: verás las camisas de Líderes' : 'Listo: verás las camisas de Alumnos', 'role')
        await flush()
      } catch (e) {
        roleRef.current = prev
        setRoleState(prev)
        toast.error((e as Error).message || 'No se pudo guardar tu rol.', 'role')
      }
    },
    [flush, toast],
  )

  const resetChecklist = useCallback(async () => {
    window.clearTimeout(timer.current)
    latest.current = new Set()
    setCompleted(new Set())
    await flush()
  }, [flush])

  const createParticipant = useCallback(
    async (fullName: string) => {
      const p = await participantApi.create(fullName)
      adopt(p)
      return p
    },
    [adopt],
  )

  const recover = useCallback(
    async (code: string) => {
      const p = await participantApi.recover(code)
      adopt(p)
      return p
    },
    [adopt],
  )

  const startFresh = useCallback(async () => {
    window.clearTimeout(timer.current)
    await participantApi.startFresh()
    adopt(null)
    setSaveStatus('idle')
  }, [adopt])

  const value = useMemo(
    () => ({ participant, loading, loadError, completed, saveStatus, role: role ?? DEFAULT_ROLE, roleChosen: role !== null, setRole, toggleItem, resetChecklist, createParticipant, recover, startFresh, reload }),
    [participant, loading, loadError, completed, saveStatus, role, setRole, toggleItem, resetChecklist, createParticipant, recover, startFresh, reload],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useParticipant() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useParticipant debe usarse dentro de ParticipantProvider')
  return ctx
}
