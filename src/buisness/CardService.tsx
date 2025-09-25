import { Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { Box, Typography } from '@mui/material'

import { Card } from '@common'

import type { FC, ReactNode } from 'react'

interface CardAboutProps {
	backgroundImage: ReactNode
	href?: string
	icon: ReactNode
	title: string
}

export const CardService: FC<CardAboutProps> = ({
	icon,
	backgroundImage,
	href,
	title
}) => {

	const content = (
		<ItemContent>
			<IconWrapper>{icon}</IconWrapper>
			<Typography variant="text_lg_bold">{title}</Typography>
		</ItemContent>
	)

	return (
		<Link
			rel="noopener noreferrer"
			style={{ height: '-webkit-fill-available' }}
			target="_blank"
			to={href}
		>
			<InfoCard elevation={1} >{content}</InfoCard>
			{backgroundImage}
		</Link>
	)
}

const ItemContent = styled(Box)`
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 100%;
	width: 100%;
`

const IconWrapper = styled(Box)`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
`

const InfoCard = styled(Card)`
	position: relative;
	cursor: pointer;
	text-decoration: none;
	color: inherit;
	box-sizing: border-box;
	height: 120px;
	width: 100%;
`
