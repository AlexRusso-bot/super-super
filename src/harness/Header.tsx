import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import { NavBar } from './NavBar'
import { PwaInstallBanner } from './PwaInstallBanner'

export const Header = memo(() => (
		<HeaderContainer>
			<PwaInstallBanner />
			<NavBar />
		</HeaderContainer>
	))

Header.displayName = 'Header'

const HeaderContainer = styled(Box)`
	position: sticky;
	height: 60px;
	left: 0;
	top: 0;
	z-index: 100;
	display: flex;
	flex-direction: column;
	width: 100%;
`
