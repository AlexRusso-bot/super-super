import { useEffect } from 'react'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { Trans } from '@lingui/react/macro'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import PersonalVideoRoundedIcon from '@mui/icons-material/PersonalVideoRounded'
import { MenuItem, Typography } from '@mui/material'
import { darkModeOptions, themes, useThemeSettings } from '@atomazing-org/design-system'

import { ColorElement, TabPanel, CustomRadioGroup, StyledSelect } from '@common'
import { useSystemTheme } from '@hooks'

import type { SelectChangeEvent } from '@mui/material'

interface Props {
	open: boolean
}

export const Appearance = ({ open }: Props) => {
	const { theme, darkMode, setDarkMode, setTheme } = useThemeSettings()
	const muiTheme = useTheme()
	const systemTheme = useSystemTheme()

	const handleAppThemeChange = (event: SelectChangeEvent<unknown>) => {
		const selectedTheme = event.target.value as string
		setTheme(selectedTheme)
	}

	useEffect(() => {
		const themeColorMeta = document.querySelector('meta[name=theme-color]')
		const defaultThemeColor = muiTheme.palette.secondary.main

		if (themeColorMeta) {
			if (open) {
				themeColorMeta.setAttribute('content', muiTheme.darkMode ? '#383838' : '#ffffff')
			} else {
				themeColorMeta.setAttribute('content', defaultThemeColor)
			}
		}
	}, [muiTheme.darkMode, muiTheme.palette.secondary.main, open])

	return (
		<TabPanel index={0}>
			<TabHeading>
				<Trans>Appearance</Trans>
			</TabHeading>
			<SectionHeading>
				<Trans>Dark Mode Options</Trans>
			</SectionHeading>
			<CustomRadioGroup
				options={darkModeOptions}
				value={darkMode}
				onChange={val => {
					setDarkMode(val)
				}}
			/>
			<SectionHeading>
				<Trans>Theme Selection</Trans>
			</SectionHeading>
			<StyledSelect
				IconComponent={ExpandMoreRoundedIcon}
				value={theme}
				onChange={handleAppThemeChange}
			>
				<StyledMenuItem value="system">
					<PersonalVideoRoundedIcon />
					&nbsp;
					<Trans>System</Trans> ({systemTheme === 'dark' ? themes[0].name : themes[1].name})
				</StyledMenuItem>
				{themes.map(themeItem => (
					<StyledMenuItem key={themeItem.name} value={themeItem.name}>
						<ColorElement
							aria-label={`Change theme - ${themeItem.name}`}
							clr={themeItem.MuiTheme.palette.primary.main}
							secondClr={themeItem.MuiTheme.palette.secondary.main}
							disableHover
						/>
						&nbsp;
						{themeItem.name}
					</StyledMenuItem>
				))}
			</StyledSelect>
		</TabPanel>
	)
}

export const TabHeading = styled(Typography)`
	font-size: 20px;
	font-weight: 600;
	margin-bottom: 12px;
`

export const SectionHeading = styled(Typography)`
	font-size: 16px;
	font-weight: 500;
	margin-top: 16px;
	margin-bottom: 4px;
`

export const StyledMenuItem = styled(MenuItem)`
	padding: 12px 20px;
	margin: 0 8px;
	display: flex;
	gap: 12px;
`
