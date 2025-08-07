import { memo, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import { t } from '@lingui/core/macro'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import FingerprintIcon from '@mui/icons-material/Fingerprint'
import InfoIcon from '@mui/icons-material/InfoRounded'
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard'
import { BottomNavigation, BottomNavigationAction, Box } from '@mui/material'
import { getFontColor, slideInBottom } from '@atomazing-org/design-system'

import { useResponsiveDisplay } from '@hooks'

import type { JSX } from 'react'

interface NavItem {
	label: string
	icon: JSX.Element
	value: string
	path?: string
	onClick?: () => void
}

export const BottomNav = memo((): JSX.Element | null => {
	const navigate = useNavigate()
	const location = useLocation()
	const isMobile = useResponsiveDisplay()

	const items: NavItem[] = useMemo(
		() => [
			{
				label: t`Новости`,
				icon: <InfoIcon />,
				value: 'about',
				path: '/',
			},
			{
				label: t`Сервисы`,
				icon: <SpaceDashboardIcon />,
				value: 'workzone',
				path: '/workzone',
			},
			{
				label: t`Благодарности`,
				icon: <EmojiEventsIcon />,
				value: 'gratitude',
				path: '/gratitude',
			},
			{
				label: t`Профиль`,
				icon: <FingerprintIcon />,
				value: 'profile',
				path: '/profile',
			},
		],
		[],
	)

	const currentValue = useMemo(() => {
		const path = location.pathname
		const match = items.find(item => item.path === path)
		return match?.value ?? null
	}, [items, location.pathname])

	if (!isMobile) return null

	return (
		<Container>
			<StyledBottomNavigation
				value={currentValue}
				showLabels
				onChange={(_, newValue: string) => {
					const selectedItem = items.find(item => item.value === newValue)
					if (selectedItem?.onClick) {
						selectedItem.onClick()
					}
					if (selectedItem?.path) {
						window.scrollTo({ top: 0, behavior: 'smooth' })
						navigate(selectedItem.path)
					}
				}}
			>
				{items.map(item => (
					<NavigationButton
						key={item.value}
						icon={item.icon}
						label={item.label}
						value={item.value}
					/>
				))}
			</StyledBottomNavigation>
		</Container>
	)
})

BottomNav.displayName = 'BottomNav'

// Styled components

const Container = styled(Box)`
	position: fixed;
	bottom: 0;
	width: 100%;
	margin: 0;
	animation: ${slideInBottom} 0.5s ease;
	z-index: 999;
`

const StyledBottomNavigation = styled(BottomNavigation)`
	background: ${({ theme }) => theme.palette.secondary.main};
	backdrop-filter: blur(20px);
	padding: 10px;
	transition:
		0.3s background,
		color;
	@media print {
		display: none;
	}
`

const NavigationButton = styled(BottomNavigationAction)`
	color: ${({ theme }) => getFontColor(theme.palette.secondary.main)};
	padding: 0;
	width: fit-content;
	min-width: fit-content;

	&:disabled {
		opacity: 0.6;

		& .MuiBottomNavigationAction-label {
			text-shadow: none;
		}
	}

	& .MuiBottomNavigationAction-label {
		font-size: 13px !important;
	}
`
