import type { Vacation } from './vacation'

export interface Colleague {
	id: string
	fullName: string
	vacations: Vacation[]
	photoUrl?: string
}
