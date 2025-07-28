import { Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { useLingui } from '@lingui/react'
import { alpha, Box, Typography } from '@mui/material'

import { Card } from '@common'

import type { FC, ReactNode } from 'react'

interface CardAboutProps {
	icon: ReactNode
	title: string
	desc: string
	href?: string
	isCustom?: boolean
	info?: boolean
}

export const CardService: FC<CardAboutProps> = ({ icon, title, desc, href, info = false }) => {
	useLingui()
	const content = (
		<ItemContent>
			<IconWrapper>{icon}</IconWrapper>
			<Box>
				<Typography alignItems="center" display="flex" gap={1} variant="text_md_semibold">
					{title}
				</Typography>
				<Typography variant="text_sm_regular">{desc}</Typography>
			</Box>
		</ItemContent>
	)

	if (href) {
		return (
			<Link rel="noopener noreferrer" target="_blank" to={href}>
				<InfoCard info={info}>{content}</InfoCard>
			</Link>
		)
	}
	return <InfoCard info={info}>{content}</InfoCard>
}

const ItemContent = styled(Box)`
	display: flex;
	align-items: flex-start;
	gap: ${({ theme }) => theme.spacing(2)};
`

const IconWrapper = styled(Box)`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
`

const InfoCard = styled(Card, {
	shouldForwardProp: prop => prop !== 'info',
})<{ info?: boolean }>`
	text-decoration: none;
	color: inherit;
	transition: all 0.2s ease;
	background-color: ${({ theme, info }) =>
		info ? alpha(theme.palette.success.light, 0.2) : alpha(theme.palette.info.main, 0.05)};

	&:hover {
		transform: translateY(-2px);
		background-color: ${({ theme, info }) =>
			info ? alpha(theme.palette.success.light, 0.3) : alpha(theme.palette.info.main, 0.1)};
	}
	width: 300px;
`
