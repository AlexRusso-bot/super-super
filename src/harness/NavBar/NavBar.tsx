import { useNavigate } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { Box, Button, Typography } from '@mui/material'

import { LogoWithText } from '@common'
import { useResponsiveDisplay } from '@utils'

import { LanguageToggle } from './LanguageToggle'
import { SettingsToggleButton } from './SettingsToggleButton'

export const NavBar = () => {
	const isMobile = useResponsiveDisplay()
	const navigate = useNavigate()
	const theme = useTheme()

	return (
		<StyledAppBar color="transparent">
			<Toolbar
				isMobile={isMobile}
				sx={{ justifyContent: 'space-between', alignItems: 'center', height: '100%' }}
			>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'center',
						height: '100%',
					}}
				>
					<Box
						sx={{ cursor: 'pointer', width: '150px', display: 'flex', alignItems: 'center' }}
						onClick={() => navigate('/')}
					>
						<LogoWithText fill={theme.palette.primary.main} />
					</Box>
				</Box>

				<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
					<ActionButton onClick={() => navigate('/')}>
						<Typography variant="text_sm_semibold">Новости</Typography>
					</ActionButton>
					<ActionButton onClick={() => navigate('/profile')}>
						<Typography variant="text_sm_semibold">Профиль</Typography>
					</ActionButton>
					<ActionButton onClick={() => navigate('/workzone')}>
						<Typography variant="text_sm_semibold">Инструменты и Сервисы</Typography>
					</ActionButton>
					<ActionButton onClick={() => navigate('/gratitude')}>
						<Typography variant="text_sm_semibold">Благодарности</Typography>
					</ActionButton>
					<LanguageToggle />
					<SettingsToggleButton />
				</Box>
			</Toolbar>
		</StyledAppBar>
	)
}

export const StyledAppBar = styled(Box)`
	position: relative;
	min-height: unset;
	padding: unset;
	box-shadow: unset;
	background-color: ${({ theme }) => theme.palette.secondary.main};
`

export const ActionButton = styled(Button)`
	text-transform: unset;
	white-space: nowrap;
	padding: 12px;
`

export const Toolbar = styled(Box, {
	shouldForwardProp: prop => prop !== 'isMobile',
})<{ isMobile: boolean }>`
	display: flex;
	justify-content: space-between;
	padding: 0 ${({ theme, isMobile }) => (isMobile ? theme.spacing(2) : theme.spacing(6))};
`
