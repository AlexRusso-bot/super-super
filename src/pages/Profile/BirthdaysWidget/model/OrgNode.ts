export interface OrgNode {
	id: string
	name: string
	role: string
	photoUrl?: string
	children?: OrgNode[]
}