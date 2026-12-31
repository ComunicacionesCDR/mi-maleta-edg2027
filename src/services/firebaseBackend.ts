import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  sendPasswordResetEmail,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
  Timestamp,
  type DocumentData,
} from 'firebase/firestore'
import { requireFirebase } from '../config/firebase'
import type { Participant, Role } from '../types'
import {
  computeProgress,
  generateAccessCode,
  generateParticipantId,
  normalizeAccessCode,
  normalizeName,
  tidyName,
} from '../lib/utils'
import { AppError, type AdminApi, type AdminUser, type ParticipantApi } from './types'

const PARTICIPANTS = 'participants'
const ACCESS_CODES = 'accessCodes'
const ADMINS = 'admins'

const toDate = (v: unknown) => (v instanceof Timestamp ? v.toDate() : null)

function toParticipant(data: DocumentData): Participant {
  return {
    participantId: data.participantId,
    fullName: data.fullName,
    normalizedName: data.normalizedName,
    accessCode: data.accessCode,
    ownerUid: data.ownerUid,
    role: data.role === 'lider' || data.role === 'alumno' ? data.role : null,
    completedItems: Array.isArray(data.completedItems) ? data.completedItems : [],
    completedCount: data.completedCount ?? 0,
    totalItems: data.totalItems ?? 0,
    progress: data.progress ?? 0,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  }
}

function friendly(e: unknown): Error {
  const code = (e as { code?: string })?.code ?? ''
  if (e instanceof AppError) return e
  // Deja el error técnico en la consola del navegador para poder diagnosticarlo.
  console.error('[MI MALETA]', code || e, e)
  if (code.includes('configuration-not-found'))
    return new AppError('El inicio de sesión de Firebase no está configurado. Avisa a los directores.')
  if (code.includes('admin-restricted-operation') || code.includes('operation-not-allowed'))
    return new AppError('El acceso anónimo no está activado en Firebase. Avisa a los directores.')
  if (code.includes('failed-precondition') || code.includes('not-found'))
    return new AppError('La base de datos todavía no está lista. Avisa a los directores.')
  if (code.includes('network') || code.includes('unavailable'))
    return new AppError('Sin conexión a internet. Revisa tu señal e inténtalo de nuevo.')
  if (code.includes('permission-denied')) return new AppError('No tienes permiso para realizar esta acción.')
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
    return new AppError('Correo o contraseña incorrectos.')
  if (code.includes('too-many-requests')) return new AppError('Demasiados intentos. Espera unos minutos.')
  return new AppError('Ocurrió un error inesperado. Inténtalo de nuevo.')
}

async function currentUser(): Promise<User | null> {
  const { auth } = requireFirebase()
  await auth.authStateReady()
  return auth.currentUser
}

/** Garantiza una sesión anónima (identificador privado persistente del dispositivo). */
async function ensureAnonymous(fresh = false): Promise<User> {
  const { auth } = requireFirebase()
  const user = await currentUser()
  if (user && user.isAnonymous && !fresh) return user
  if (user) await signOut(auth)
  const cred = await signInAnonymously(auth)
  return cred.user
}

async function findOwned(uid: string): Promise<Participant | null> {
  const { db } = requireFirebase()
  const snap = await getDocs(query(collection(db, PARTICIPANTS), where('ownerUid', '==', uid), limit(1)))
  return snap.empty ? null : toParticipant(snap.docs[0].data())
}

export const firebaseParticipantApi: ParticipantApi = {
  async saveRole(participantId: string, role: Role) {
    const { db } = requireFirebase()
    try {
      await updateDoc(doc(db, PARTICIPANTS, participantId), { role, updatedAt: serverTimestamp() })
    } catch (e) {
      throw friendly(e)
    }
  },

  async getCurrent() {
    try {
      const user = await currentUser()
      if (!user || !user.isAnonymous) return null
      return await findOwned(user.uid)
    } catch (e) {
      throw friendly(e)
    }
  },

  async create(rawName) {
    try {
      const { db } = requireFirebase()
      const user = await ensureAnonymous()
      // Evita duplicados: un dispositivo = una maleta activa.
      const existing = await findOwned(user.uid)
      if (existing) return existing

      const fullName = tidyName(rawName)
      for (let attempt = 0; attempt < 3; attempt++) {
        const participantId = generateParticipantId()
        const accessCode = generateAccessCode()
        const batch = writeBatch(db)
        batch.set(doc(db, PARTICIPANTS, participantId), {
          participantId,
          fullName,
          normalizedName: normalizeName(fullName),
          accessCode,
          ownerUid: user.uid,
          completedItems: [],
          completedCount: 0,
          totalItems: computeProgress([]).totalItems,
          progress: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        })
        batch.set(doc(db, ACCESS_CODES, accessCode), { participantId, createdAt: serverTimestamp() })
        try {
          await batch.commit()
          const snap = await getDoc(doc(db, PARTICIPANTS, participantId))
          return toParticipant(snap.data()!)
        } catch (e) {
          // Si el código ya existía (muy improbable) se reintenta con otro.
          if (attempt === 2) throw e
        }
      }
      throw new AppError('No se pudo crear tu maleta.')
    } catch (e) {
      throw friendly(e)
    }
  },

  async startFresh() {
    const { auth } = requireFirebase()
    await signOut(auth)
  },

  async recover(raw) {
    const code = normalizeAccessCode(raw)
    if (!code) throw new AppError('El código debe tener el formato EDG-XXXX-XXXX.')
    try {
      const { db } = requireFirebase()
      const user = await ensureAnonymous(true)
      const codeSnap = await getDoc(doc(db, ACCESS_CODES, code))
      if (!codeSnap.exists()) throw new AppError('No encontramos ninguna maleta con ese código.')
      const participantId = codeSnap.data().participantId as string
      // Las reglas solo permiten este cambio si claimCode coincide con el código guardado.
      await updateDoc(doc(db, PARTICIPANTS, participantId), {
        ownerUid: user.uid,
        claimCode: code,
        updatedAt: serverTimestamp(),
      })
      const snap = await getDoc(doc(db, PARTICIPANTS, participantId))
      return toParticipant(snap.data()!)
    } catch (e) {
      throw friendly(e)
    }
  },

  async saveProgress(participantId, completed, role) {
    const { db } = requireFirebase()
    const data = computeProgress(completed, role)
    const write = updateDoc(doc(db, PARTICIPANTS, participantId), { ...data, updatedAt: serverTimestamp() })
    // Sin internet la escritura queda en cola local y se sincroniza al reconectar.
    if (!navigator.onLine) {
      write.catch(() => undefined)
      return 'queued'
    }
    const timeout = new Promise<'queued'>((r) => setTimeout(() => r('queued'), 8000))
    try {
      return await Promise.race([write.then(() => 'synced' as const), timeout])
    } catch (e) {
      throw friendly(e)
    }
  },
}

async function asAdmin(user: User | null): Promise<AdminUser | null> {
  if (!user || user.isAnonymous) return null
  const { db } = requireFirebase()
  try {
    const snap = await getDoc(doc(db, ADMINS, user.uid))
    return snap.exists() ? { uid: user.uid, email: user.email ?? '' } : null
  } catch {
    return null
  }
}

export const firebaseAdminApi: AdminApi = {
  onAdminChange(cb) {
    const { auth } = requireFirebase()
    return onAuthStateChanged(auth, async (user) => cb(await asAdmin(user)))
  },
  async login(email, password) {
    const { auth } = requireFirebase()
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
      const admin = await asAdmin(cred.user)
      if (!admin) {
        await signOut(auth)
        throw new AppError('Esta cuenta no tiene permisos de director.')
      }
      return admin
    } catch (e) {
      throw friendly(e)
    }
  },
  async loginWithGoogle() {
    const { auth } = requireFirebase()
    try {
      const provider = new GoogleAuthProvider()
      provider.setCustomParameters({ prompt: 'select_account' })
      const cred = await signInWithPopup(auth, provider)
      const admin = await asAdmin(cred.user)
      if (!admin) {
        const uid = cred.user.uid
        const email = cred.user.email ?? ''
        await signOut(auth)
        throw new AppError(
          `La cuenta ${email} todavía no tiene permisos de director. Comparte este ID con quien administra Firebase para activarla:`,
          uid,
        )
      }
      return admin
    } catch (e) {
      const code = (e as { code?: string })?.code ?? ''
      if (code.includes('popup-closed') || code.includes('cancelled-popup'))
        throw new AppError('Se cerró la ventana de Google antes de terminar.')
      if (code.includes('popup-blocked'))
        throw new AppError('Tu navegador bloqueó la ventana de Google. Permite ventanas emergentes e inténtalo de nuevo.')
      throw friendly(e)
    }
  },
  async logout() {
    await signOut(requireFirebase().auth)
  },
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(requireFirebase().auth, email.trim())
    } catch (e) {
      throw friendly(e)
    }
  },
  subscribeParticipants(cb, onError) {
    const { db } = requireFirebase()
    return onSnapshot(
      collection(db, PARTICIPANTS),
      (snap) => cb(snap.docs.map((d) => toParticipant(d.data()))),
      (e) => onError(friendly(e)),
    )
  },
}
