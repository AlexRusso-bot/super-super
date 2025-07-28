import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import { useResponsiveDisplay } from '@hooks'

import { NavBar } from './NavBar'
import { PwaInstallBanner } from './PwaInstallBanner'
import { Sidebar, SidebarButton } from './Sidebar'

export const Header = memo(() => {
	const isMobile = useResponsiveDisplay()
	return (
		<HeaderContainer>
			<PwaInstallBanner />
			{isMobile ? <SidebarButton /> : <NavBar />}
			<Sidebar />
		</HeaderContainer>
	)
})

Header.displayName = 'Header'

const HeaderContainer = styled(Box)`
	position: sticky;
	height: 100px;
	left: 0;
	top: 0;
	z-index: 100;
	display: flex;
	flex-direction: column;
	width: 100%;
`
