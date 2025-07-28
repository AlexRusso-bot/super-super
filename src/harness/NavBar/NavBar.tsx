import { useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import { Box, Button } from '@mui/material'

import logo from '@assets/logo.svg'

import { LanguageToggle } from './LanguageToggle'
import { SettingsToggleButton } from './SettingsToggleButton'

export const NavBar = () => {
	const navigate = useNavigate()

	return (
		<StyledAppBar color="transparent">
			<Toolbar sx={{ justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'center',
						height: '100%',
					}}
				>
					<Box
						sx={{ cursor: 'pointer', width: '100px', display: 'flex', alignItems: 'center' }}
						onClick={() => navigate('/')}
					>
						<img alt="Logo" src={logo} />
					</Box>
				</Box>

				<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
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

export const Toolbar = styled(Box)`
	display: flex;
	justify-content: space-between;
	padding-left: ${({ theme }) => theme.spacing(4)};
	padding-right: ${({ theme }) => theme.spacing(4)};
`
