import { useEffect, useState } from 'react'
import styled from '@emotion/styled'
import { t } from '@lingui/core/macro'
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import { Box, DialogContent, Divider, Tabs, Tab, alpha } from '@mui/material'

import { CustomDialogTitle, ResponsiveModal, TabGroupProvider } from '@common'
import { useResponsiveDisplay } from '@hooks'

import { Appearance } from './panels'

import type { TabProps } from '@mui/material'
import type { JSX } from 'react'

const tabsOptions: { icon: JSX.Element; label: string }[] = [
	{ icon: <PaletteRoundedIcon />, label: 'Appearance' },
]

interface SettingsProps {
	open: boolean
	onClose: () => void
}

export const SettingsModal = ({ open, onClose: handleClose }: SettingsProps) => {
	const [tabValue, setTabValue] = useState<number>(0)
	const isMobile = useResponsiveDisplay()
	const labelToSlug = (label: string) => label.replaceAll(/\s+/g, '')

	const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
		setTabValue(newValue)
		const tabSlug = labelToSlug(tabsOptions[newValue].label)
		globalThis.location.hash = `#settings/${tabSlug}`
	}

	useEffect(() => {
		const handleHashChange = () => {
			const { hash } = globalThis.location
			const match = hash.match(/^#settings\/(\w+)/)
			if (match) {
				const slug = match[1]
				const foundIndex = tabsOptions.findIndex(tab => labelToSlug(tab.label) === slug)
				if (foundIndex !== -1) {
					setTabValue(foundIndex)
				}
			}
		}
		handleHashChange()
		globalThis.addEventListener('hashchange', handleHashChange)
		return () => globalThis.removeEventListener('hashchange', handleHashChange)
	}, [])

	useEffect(() => {
		if (!open) return
		const { hash } = globalThis.location
		const match = hash.match(/^#settings\/(\w+)/)
		if (!match) {
			const defaultTabSlug = labelToSlug(tabsOptions[0].label)
			globalThis.location.hash = `#settings/${defaultTabSlug}`
		}
	}, [open])

	return (
		<ResponsiveModal height="fit-content" open={open} onClose={handleClose}>
			<CustomDialogTitle
				icon={<SettingsRoundedIcon color="inherit" />}
				subTitle={t`Manage Your settings and preferences`}
				title={t`Settings`}
				removeDivider
				onClose={handleClose}
			/>
			<Divider sx={{ mb: 2 }} />
			<StyledDialogContent>
				<Tabs
					aria-label="Settings tabs"
					orientation="vertical"
					sx={{ borderRight: 1, borderColor: 'divider' }}
					value={tabValue}
					variant="scrollable"
					onChange={handleTabChange}
				>
					{tabsOptions.map((tab, index) => (
						<StyledTab
							icon={tab.icon}
							label={isMobile ? undefined : tab.label}
							{...a11yProps(index)}
							key={index}
						/>
					))}
				</Tabs>
				<StyledTabContent className="customScrollbar" isMobile={isMobile}>
					<TabGroupProvider name="settings" value={tabValue}>
						<Appearance open={open} />
					</TabGroupProvider>
				</StyledTabContent>
			</StyledDialogContent>
		</ResponsiveModal>
	)
}

function a11yProps(index: number) {
	return {
		id: `vertical-tab-${index}`,
		'aria-controls': `vertical-tabpanel-${index}`,
	}
}

export const UnstyledTab = (props: TabProps) => {
	const isMobile = useResponsiveDisplay()
	return <Tab iconPosition={isMobile ? 'top' : 'start'} {...props} />
}

export const StyledTab = styled(UnstyledTab)`
	justify-content: flex-start;
	margin-right: 12px;
	min-height: 0;
	padding: 18px;

	color: ${({ theme }) =>
		theme.darkMode ? 'inherit !important' : `${theme.palette.primary.main} !important`};

	& .MuiSvgIcon-root {
		color: ${({ theme }) => (theme.darkMode ? 'inherit' : `${theme.palette.primary.main}`)};
	}

	& .MuiButtonBase-root {
		color: inherit;
	}

	&.Mui-selected {
		background-color: ${({ theme }) => `${alpha(theme.palette.primary.main, 0.1)}`};
	}

	@media (max-width: 768px) {
		font-size: 13px;
		min-height: 0;
		min-width: fit-content;
		padding: 10px 10px;
		margin: 0 8px;
	}
`

export const StyledDialogContent = styled(DialogContent)`
	display: flex;
	min-height: 400px;
	margin: 0;
	padding: 0;
	overflow: hidden;
`

export const StyledTabContent = styled(Box, {
	shouldForwardProp: prop => prop !== 'isMobile',
})<{ isMobile: boolean }>`
	flex: 1;
	padding: 0;
	margin: ${({ isMobile }) => (isMobile ? '0 12px' : '0 20px')};
	overflow-y: auto;
`
