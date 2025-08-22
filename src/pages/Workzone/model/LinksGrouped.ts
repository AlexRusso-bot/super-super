import type { ReactNode } from 'react'

export interface LinkItem {
	id: string
	title: string
	desc: string
	icon: ReactNode
	backgroundImage: ReactNode
}

export interface LinksGrouped {
	security: {
		categoryTitle: string
		links: LinkItem[]
	}
	processes: {
		categoryTitle: string
		links: LinkItem[]
	}
	workTools: {
		categoryTitle: string
		links: LinkItem[]
	}
	documentsAndTemplates: {
		categoryTitle: string
		links: LinkItem[]
	}
}
