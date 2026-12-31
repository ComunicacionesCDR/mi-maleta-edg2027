import type { Participant, Role } from '../types'

export interface ParticipantApi {
  /** Maleta vinculada a este dispositivo (o null si no hay). */
  getCurrent(): Promise<Participant | null>
  /** Crea la maleta del participante (o devuelve la existente de este dispositivo). */
  create(fullName: string): Promise<Participant>
  /** Desvincula este dispositivo para que otra persona cree su propia maleta. */
  startFresh(): Promise<void>
  /** Recupera una maleta con su código privado EDG-XXXX-XXXX. */
  recover(accessCode: string): Promise<Participant>
  /** Guarda los artículos marcados. */
  saveProgress(participantId: string, completedItems: string[], role: Role | null): Promise<'synced' | 'queued'>
  /** Guarda si el participante es alumno o líder. */
  saveRole(participantId: string, role: Role): Promise<void>
}

export interface AdminUser {
  uid: string
  email: string
}

export interface AdminApi {
  onAdminChange(cb: (admin: AdminUser | null) => void): () => void
  login(email: string, password: string): Promise<AdminUser>
  loginWithGoogle(): Promise<AdminUser>
  logout(): Promise<void>
  resetPassword(email: string): Promise<void>
  subscribeParticipants(cb: (list: Participant[]) => void, onError: (e: Error) => void): () => void
}

export class AppError extends Error {
  /** Dato extra para mostrar (p. ej. el UID de una cuenta sin permisos). */
  detail?: string
  constructor(message: string, detail?: string) {
    super(message)
    this.name = 'AppError'
    this.detail = detail
  }
}
