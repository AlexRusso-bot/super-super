import type { Link } from './Link'
import type { ReactNode } from 'react'


export interface MyActivity {
	id: string
	title: string
	type: string
	created: string
	backgroundImage: ReactNode
	service: Link
	deadline: boolean
}
