import styled from '@emotion/styled'
import { SwipeableDrawer, Divider, MenuItem, Box } from '@mui/material'
import { ColorPalette, installAppAnimation, logoutAnimation } from '@atomazing-org/design-system'

export const Container = styled(Box)`
	position: absolute;
	right: 16vw;
	top: 14px;
	z-index: 900;

	@media (max-width: 1024px) {
		right: 16px;
	}

	@media print {
		display: none;
	}
`

export const StyledSwipeableDrawer = styled(SwipeableDrawer)`
	& .MuiPaper-root {
		border-bottom-right-radius: 0;
		border-top-right-radius: 0;
		min-width: 300px;
		box-shadow: none;
		padding: 4px 12px;
		color: ${({ theme }) => (theme.darkMode ? ColorPalette.fontLight : '#101727')};
		z-index: 999;

		@media (min-width: 1920px) {
			min-width: 310px;
		}

		@media (max-width: 1024px) {
			min-width: 270px;
		}

		@media (max-width: 600px) {
			min-width: 55vw;
		}
	}
`

export const StyledMenuItem = styled(MenuItem)`
	padding: 16px 12px;
	box-shadow: none;
	gap: 12px;

	& svg {
		color: ${({ theme }) =>
			theme.darkMode ? `${ColorPalette.fontLight} !important` : theme.palette.primary.main};
	}
	& svg.SettingsRoundedIcon {
		color: ${({ theme }) =>
			theme.darkMode ? theme.palette.primary.main : `${ColorPalette.fontLight} !important`};
	}

	&:hover {
		& svg.InstallDesktopRoundedIcon {
			animation: ${installAppAnimation} 0.8s ease-in alternate;
		}
		& svg.LogoutIcon {
			animation: ${logoutAnimation} 0.5s ease-in alternate;
		}
	}
`

export const SettingsMenuItem = styled(StyledMenuItem)`
	background: ${({ theme }) => (theme.darkMode ? '#1f1f1f' : '#101727')};
	color: ${ColorPalette.fontLight} !important;
	margin-top: 8px !important;

	&:hover {
		background: ${({ theme }) => (theme.darkMode ? '#1f1f1fb2' : '#101727b2')};

		& svg.SettingsRoundedIcon {
			transform: rotate(180deg);
		}
	}
`

export const StyledDivider = styled(Divider)`
	margin: 8px 4px;
`

export const LogoContainer = styled(Box)`
	display: flex;
	align-items: center;
	padding: 12px 20% 16px 12px;
	gap: 12px;
	cursor: pointer;
`

export const ProfileOptionsBottom = styled(Box)`
	margin-top: auto;
	margin-bottom: 16px;
	display: flex;
	flex-direction: column;
	gap: 12px;
`
