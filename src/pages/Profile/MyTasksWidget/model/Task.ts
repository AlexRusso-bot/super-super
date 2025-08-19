import type { Link } from './Link'

export interface MyTask {
	id: string
	title: string
	status: string
	dedline: string
	priority: string
	links: Link[]
	progress?: number
}
