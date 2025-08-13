export interface Member {
	id: string
	fullName: string
	role: string
	photoUrl?: string
	status?: 'online' | 'offline' | 'busy' | 'ooo'
	oooUntil?: string // ISO
	birthday?: string // ISO (yyyy-mm-dd)
}