export type CategoryIcon = 'shirt' | 'calendar' | 'shower' | 'papers' | 'alert' | 'drama' | 'workshop'
export type CategoryTone = 'royal' | 'navy' | 'sky'

export interface ChecklistItem {
  id: string
  label: string
  tag?: 'OBLIGATORIO'
  note?: string
  /** Foto opcional (ruta dentro de /public) */
  image?: string
}

/** Un día del calendario de camisas */
export interface ScheduleDay {
  day: string
  date: number
  /** Artículo (camisa) que se usa ese día */
  itemId?: string
  /** Texto para días sin camisa (llegada / regreso) */
  text?: string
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
}

export interface Participant {
  participantId: string
  fullName: string
  normalizedName: string
  accessCode: string
  ownerUid: string
  completedItems: string[]
  completedCount: number
  totalItems: number
  progress: number
  createdAt: Date | null
  updatedAt: Date | null
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error' | 'offline'
