import type { ReactNode } from 'react'

export type ModuleName = 'alba' | 'hurma' | 'clan' | 'pampa' | 'rooms' | 'timesheet' | 'bpmshop'

export interface Service {
	id: ModuleName
	title: string
	desc: string
	icon: ReactNode
	backgroundImage: ReactNode
	isLarge?: boolean
	status: string
}
