export type Role = 'alumno' | 'lider'

export type CategoryIcon = 'shirt' | 'calendar' | 'shower' | 'papers' | 'alert' | 'drama' | 'workshop'
export type CategoryTone = 'royal' | 'navy' | 'sky'

export interface ChecklistItem {
  id: string
  label: string
  tag?: 'OBLIGATORIO'
  note?: string
  /** Foto opcional (ruta dentro de /public) */
  image?: string
  /** Si se indica, el artículo solo aparece para esos roles */
  roles?: Role[]
}

/** Un día del calendario de camisas */
export interface ScheduleDay {
  day: string
  date: number
  /** Artículo (camisa) que se usa ese día */
  itemId?: string
  /** Texto para días sin camisa (llegada / regreso) */
  text?: string
  /** Texto secundario bajo el día (p. ej. "Camisa de Castillo") */
  subText?: string
  /** Artículo extra de ese día (p. ej. ropa formal de graduación) */
  extraItemId?: string
  extraText?: string
}

export interface Category {
  id: string
  title: string
  subtitle?: string
  icon: CategoryIcon
  tone: CategoryTone
  highlight?: boolean
  optional?: boolean
  items: ChecklistItem[]
  schedule?: ScheduleDay[]
  /** Calendario distinto para alumnos y líderes */
  schedules?: Record<Role, ScheduleDay[]>
  /** Título distinto según el rol */
  titleByRole?: Record<Role, string>
  /** Afiche oficial por rol (ruta dentro de /public) */
  posterByRole?: Record<Role, string>
}

export interface Participant {
  participantId: string
  fullName: string
  normalizedName: string
  accessCode: string
  ownerUid: string
  role: Role | null
  completedItems: string[]
  completedCount: number
  totalItems: number
  progress: number
  createdAt: Date | null
  updatedAt: Date | null
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error' | 'offline'
