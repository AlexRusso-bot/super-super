import { useNavigate } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import { ColorPalette } from '@atomazing-org/design-system'

import { LogoWithText } from '@common'
import { closeModal, useAppDispatch, useAppSelector } from '@store'
import { systemInfo } from '@utils'

import { StyledSwipeableDrawer, LogoContainer } from './components'
import { SidebarMenu } from './SidebarMenu'

export const Sidebar = () => {
	const dispatch = useAppDispatch()
	const modalType = useAppSelector(state => state.modal.modalType)
	const navigate = useNavigate()
	const theme = useTheme()

	return (
		<StyledSwipeableDrawer
			anchor="right"
			disableBackdropTransition={systemInfo.os !== 'iOS'}
			disableDiscovery={systemInfo.os === 'iOS'}
			id="profile-sidebar-menu"
			open={modalType === 'sidebar'}
			onClose={() => dispatch(closeModal())}
			onOpen={e => e.preventDefault()}
		>
			<LogoContainer
				translate="no"
				onClick={() => {
					navigate('/')
					dispatch(closeModal())
				}}
			>
				<LogoWithText fill={theme.darkMode ? ColorPalette.fontLight : theme.palette.primary.main} />
			</LogoContainer>
			<SidebarMenu />
		</StyledSwipeableDrawer>
	)
}
