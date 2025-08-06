import { Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { useLingui } from '@lingui/react'
import { alpha, Box, Typography } from '@mui/material'

import { Card } from '@common'
import { chengeModule, openModal, useAppDispatch } from '@store'

import type { ModuleName } from '@models'
import type { FC, ReactNode } from 'react'

interface CardAboutProps {
	icon: ReactNode
	title: string
	id: ModuleName
	desc: string
	href?: string
	isCustom?: boolean
	info?: boolean

	isActive: boolean
}

export const CardService: FC<CardAboutProps> = ({
	icon,
	id,
	title,
	desc,
	href,
	info = false,
	isActive,
}) => {
	const dispatch = useAppDispatch()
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
	return (
		<InfoCard
			info={isActive}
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
		</InfoCard>
	)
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
	cursor: pointer;
	text-decoration: none;
	color: inherit;
	transition: all 0.2s ease;
	background-color: ${({ theme, info }) =>
		info ? alpha(theme.palette.success.main, 0.05) : alpha(theme.palette.error.main, 0.05)};

	&:hover {
		transform: translateY(-2px);
		background-color: ${({ theme, info }) =>
			info ? alpha(theme.palette.success.main, 0.2) : alpha(theme.palette.error.main, 0.2)};
	}

	max-width: 100%;
`
