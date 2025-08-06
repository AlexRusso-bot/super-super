import { Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { useLingui } from '@lingui/react'
import { Box, Typography } from '@mui/material'

import { Card } from '@common'
import { chengeModule, openModal, useAppDispatch } from '@store'

import type { ModuleName } from '@models'
import type { FC, ReactNode } from 'react'

interface CardAboutProps {
	icon: ReactNode
	title: string
	id: ModuleName
	desc: string
	backgroundImage: ReactNode
	href?: string
	isCustom?: boolean
	isLarge?: boolean
}

export const CardService: FC<CardAboutProps> = ({
	icon,
	isLarge,
	id,
	title,
	desc,
	backgroundImage,
	href,
}) => {
	const dispatch = useAppDispatch()
	useLingui()
	const content = (
		<ItemContent>
			<Box display="flex" justifyContent="space-between" width="100%">
				<Typography variant={isLarge ? 'header_2xl_bold' : 'text_xl_semibold'}>{title}</Typography>
				<IconWrapper>{icon}</IconWrapper>
			</Box>
			<Typography variant={isLarge ? 'header_sm_regular' : 'text_sm_regular'}>{desc}</Typography>
		</ItemContent>
	)

	if (href) {
		return (
			<Link rel="noopener noreferrer" target="_blank" to={href}>
				<InfoCard>{content}</InfoCard>
				{backgroundImage}
			</Link>
		)
	}
	return (
		<InfoCard
			onClick={() => {
				dispatch(
					chengeModule({
						moduleType: id,
					}),
				)
				dispatch(
					openModal({
						modalType: 'remoteAppModal',
						modalProps: {
							appId: id,
						},
					}),
				)
			}}
		>
			{content}
			{backgroundImage}
		</InfoCard>
	)
}

const ItemContent = styled(Box)`
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	justify-content: space-between;

	height: 100%;
	gap: ${({ theme }) => theme.spacing(2)};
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
	transition: all 0.2s ease;
	&:hover {
		transform: translateY(-2px);
		opacity: 0.8;
	}
	max-width: 100%;
`
