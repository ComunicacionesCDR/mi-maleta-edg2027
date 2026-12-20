export type CategoryIcon = 'shirt' | 'shower' | 'papers' | 'alert' | 'drama' | 'workshop'
export type CategoryTone = 'royal' | 'navy' | 'sky'

export interface ChecklistItem {
  id: string
  label: string
  tag?: 'OBLIGATORIO'
  note?: string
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
