import { useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import { Box, Button, Typography } from '@mui/material'

import { Logo } from '@common'
import { useAuth } from '@services'
import { useResponsiveDisplay } from '@utils'

import { SettingsToggleButton } from './SettingsToggleButton'

export const NavBar = () => {
	const { signinRedirect, revokeTokens, removeUser } = useAuth()
	const isMobile = useResponsiveDisplay()
	const navigate = useNavigate()

	const handleLogout = async () => {
		console.log('logout')
		await revokeTokens()
		await removeUser()
		localStorage.clear()
		sessionStorage.clear()
		await signinRedirect({
			redirect_uri: globalThis.location.href,
		})
	}

	return (
		<StyledAppBar color="transparent">
			<Toolbar
				isMobile={isMobile}
				sx={{ justifyContent: 'space-between', alignItems: 'center', height: '100%' }}
			>
				<LogoContainer onClick={() => navigate('/')}>
					<Logo/>
				</LogoContainer>
				<Box>
					<SettingsToggleButton />
					<ActionButton onClick={handleLogout}>
						<Typography variant="text_sm_semibold">Logout</Typography>
					</ActionButton>
				</Box>
			</Toolbar>
		</StyledAppBar>
	)
}

export const StyledAppBar = styled(Box)`
	position: relative;
	padding: ${({ theme }) => theme.spacing(1)} 0;
	min-height: unset;
	box-shadow: unset;
	background-color: ${({ theme }) => theme.palette.secondary.main};
`

export const ActionButton = styled(Button)`
	text-transform: unset;
	white-space: nowrap;
`

const LogoContainer = styled(Box)`
	display: flex;
	cursor: pointer;
	align-items: center;
`

export const Toolbar = styled(Box, {
	shouldForwardProp: prop => prop !== 'isMobile',
})<{ isMobile: boolean }>`
	display: flex;
	justify-content: space-between;
	padding: 0 ${({ theme, isMobile }) => (isMobile ? theme.spacing(2) : theme.spacing(6))};
`
