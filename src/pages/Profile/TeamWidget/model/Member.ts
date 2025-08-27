export interface Member {
	id: string
	fullName: string
	role: string
	photoUrl?: string
	birthday: Date // ISO (yyyy-mm-dd)
	grade: 'Junior' | 'Middle' | 'Senior' | 'Lead' | 'Architect' | 'Manager' | 'CEO' | 'CTO' | 'CFO' | 'COO' | 'PM'
}