import { memo } from 'react'
import { ListItem as ListItemMui, ListItemIcon, ListItemText, styled } from '@mui/material'

import type { ReactNode } from 'react'

interface Props {
	isCustom?: boolean
	icon?: ReactNode
	children: ReactNode
}

export const ListItem = memo(({ icon, children, isCustom }: Props) => (
	<ListItemCustom isCustom={isCustom} sx={{ py: 0.5 }}>
		{icon && <ListItemIcon sx={{ minWidth: 36 }}>{icon}</ListItemIcon>}
		<ListItemText primary={children} />
	</ListItemCustom>
))

ListItem.displayName = 'ListItem'

const ListItemCustom = styled(ListItemMui, {
	shouldForwardProp: prop => prop !== 'isCustom',
})<{ isCustom?: boolean }>`
	border-radius: ${({ isCustom }) => isCustom && `12px;`};
	background-color: ${({ isCustom }) => isCustom && `rgba(32, 57, 89, 0.1)`};
	@media (max-width: 1050px) {
		padding: 0 8px;
	}
	&:hover {
		background-color: ${({ isCustom }) => isCustom && `rgba(32, 57, 89, 0.3)`};
	}
`
