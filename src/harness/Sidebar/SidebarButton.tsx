import { IconButton } from '@mui/material'

import { UserAvatar } from '@common'
import { openModal, useAppDispatch, useAppSelector } from '@store'

import { Container } from './components'

import type { RootState } from '@store'

export const SidebarButton = () => {
	const login = useAppSelector((state: RootState) => state.user.login)
	const dispatch = useAppDispatch()

	return (
		<Container>
			<IconButton
				aria-haspopup="true"
				aria-label="Sidebar"
				sx={{ zIndex: 1 }}
				onClick={() => dispatch(openModal({ modalType: 'sidebar' }))}
			>
				<UserAvatar alt="User" size="52px" pulse>
					{login}
				</UserAvatar>
			</IconButton>
		</Container>
	)
}
