import { Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { Box, Chip, Typography } from '@mui/material'

import { Card } from '@common'
import { openModal, useAppDispatch } from '@store'

import type { ModuleName } from '@models'
import type { FC, ReactNode } from 'react'

interface CardAboutProps {
	title: string
	id?: ModuleName
	desc: string
	backgroundImage: ReactNode
	href?: string
	isCustom?: boolean
	isLarge?: boolean
	status?: string
	icon?: ReactNode
}

export const CardService: FC<CardAboutProps> = ({
	icon,
	isLarge,
	id,
	title,
	desc,
	backgroundImage,
	href,
	status,
}) => {
	const dispatch = useAppDispatch()

	const getColor = () => {
		if (status === 'Подключен') {
			return 'success'
		}
		if (status === 'Тестируется') {
			return 'warning'
		}
		if (status === 'В работе') {
			return 'info'
		}
		return 'error'
	}

	const content = (
		<ItemContent>
			<Box display="flex" gap={2} justifyContent="space-between" width="100%">
				<Typography variant={isLarge ? 'header_xl_bold' : 'text_lg_semibold'}>{title}</Typography>
				{icon && <IconWrapper>{icon}</IconWrapper>}
			</Box>
			<Typography variant={isLarge ? 'text_lg_regular' : 'text_sm_regular'}>{desc}</Typography>
			{status && <Chip color={getColor()} label={status} variant="filled" />}
		</ItemContent>
	)

	if (href) {
		return (
			<Link
				rel="noopener noreferrer"
				style={{ height: '-webkit-fill-available' }}
				target="_blank"
				to={href}
			>
				<InfoCard>{content}</InfoCard>
				{backgroundImage}
			</Link>
		)
	}
	return (
		<InfoCard
			onClick={() => {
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
	gap: ${({ theme }) => theme.spacing(1)};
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
	max-width: 100%;
	box-sizing: border-box;
	height: 100%;
`
