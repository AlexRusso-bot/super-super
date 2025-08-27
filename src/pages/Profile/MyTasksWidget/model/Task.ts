import type { Link } from './Link'

export interface MyTask {
	id: string
	title: string
	status: string
	created: string
	deadline: boolean
	links: Link[]
	progress?: number
}
