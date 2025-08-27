export interface Member {
	id: string
	fullName: string
	role: string
	photoUrl?: string
	status?: 'online' | 'offline' | 'busy' | 'ooo'
	birthday: Date
	grade: 'Junior' | 'Middle' | 'Senior' | 'Lead' | 'Architect' | 'Manager' | 'CEO' | 'CTO' | 'CFO' | 'COO' | 'PM'
}