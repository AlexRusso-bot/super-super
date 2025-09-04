import type { Language } from './Language'
import type { Skill } from './Skill'
import type { Students } from './Students'

export interface ProfileData {
	id: string
	fullName: string
	photoUrl?: string
	position: string
	department?: string
	company?: string
	project?: { name: string; role?: string }
	startDate: Date // ISO
	status?: 'online' | 'offline' | 'ooo' | 'busy'
	skills?: Skill[]
	interests?: string[]
	languages?: Language[]
	sourceMeta?: { syncedAt?: string; provider?: string }
	profileUrl?: string
	studens: Students[]
}
