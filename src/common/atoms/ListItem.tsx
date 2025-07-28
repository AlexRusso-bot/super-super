import { memo } from 'react'
import { ListItem as ListItemMui, ListItemIcon, ListItemText } from '@mui/material'

import type { ReactNode } from 'react'

export const ListItem = memo(({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
	<ListItemMui sx={{ py: 0.5 }}>
		<ListItemIcon sx={{ minWidth: 36 }}>{icon}</ListItemIcon>
		<ListItemText primary={children} />
	</ListItemMui>
))

ListItem.displayName = 'ListItem'
