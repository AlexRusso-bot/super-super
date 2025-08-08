import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import { useResponsiveDisplay } from '@hooks'

import { BottomNav } from './BottomNav'
import { Header } from './Header'

import type { ReactNode } from 'react'

interface Props {
	children: ReactNode
}

export const Harness = memo(({ children }: Props) => {
	const isMobile = useResponsiveDisplay()

	return (
		<StyledContainer>
			<Header />
			<PageContext isMobile={isMobile}>{children}</PageContext>
			<BottomNav />
		</StyledContainer>
	)
})

Harness.displayName = 'Harness'

const StyledContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	height: 100%;
`

const PageContext = styled(Box, {
	shouldForwardProp: prop => prop !== 'isMobile',
})<{ isMobile: boolean }>`
	overflow: auto;
	padding: 0 ${({ theme, isMobile }) => (isMobile ? theme.spacing(2) : theme.spacing(6))};
	padding-bottom: ${({ isMobile }) => (isMobile ? '64px' : '0')};
	padding-top: ${({ theme }) => theme.spacing(3)};
`
