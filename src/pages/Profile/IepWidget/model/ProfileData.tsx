import type { Language } from './Language'
import type { ResumeFile } from './ResumeFile'
import type { Skill } from './Skill'

export interface ProfileData {
	id: string
	fullName: string
	photoUrl?: string
	position: string
	department?: string
	company?: string // внешний работодатель, если не наш
	project?: { name: string; role?: string }
	startDate: Date // ISO
	status?: 'online' | 'offline' | 'ooo' | 'busy'
	resumes?: ResumeFile[]
	skills?: Skill[]
	interests?: string[]
	languages?: Language[]
	sourceMeta?: { syncedAt?: string; provider?: string }
	profileUrl?: string
}
