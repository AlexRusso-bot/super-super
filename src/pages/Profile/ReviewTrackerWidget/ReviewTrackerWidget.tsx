import { useEffect, useState } from 'react'
import InfoIcon from '@mui/icons-material/Info'
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled'
import { alpha, Box, IconButton, styled, Tooltip, Typography } from '@mui/material'

import { Card } from '@common'

import { pluralizeDays } from './utils'

interface Props {
	dayLastReview: number
}

export const ReviewTrackerWidget = ({ dayLastReview }: Props) => {
	const [color, setColor] = useState<'main' | 'redy' | 'active'>('main')

	useEffect(() => {
		if (dayLastReview > 365) setColor('redy')
	}, [dayLastReview])

	return (
		<WidgetContainer color={color}>
			<Box alignItems="center" display="flex" gap={1}>
				<Typography color="secondary" variant="header_lg_bold">
					{dayLastReview}
				</Typography>
				<Typography color="secondary" variant="text_xs_regular">
					{pluralizeDays(dayLastReview)} с последней оценки
				</Typography>
			</Box>

			<Box display="flex" justifyContent="center">
				{color === 'active' ? (
					<ButtonContainer>
						<Typography color="secondary" variant="header_xs_bold">
							Период оценки
						</Typography>
					</ButtonContainer>
				) : (
					<IconButton color="secondary" size="large" onClick={() => setColor('active')}>
						<PlayCircleFilledIcon
							color="secondary"
							fontSize="large"
							sx={{ width: '60px', height: '60px' }}
						/>
					</IconButton>
				)}
			</Box>
			{color === 'redy' && (
				<Tooltip title="Давно не было оценки, не хочешь запустить?">
					<InfoIcon color="secondary" sx={{ width: '20px', height: '20px' }} />
				</Tooltip>
			)}
		</WidgetContainer>
	)
}

ReviewTrackerWidget.displayName = 'ReviewTrackerWidget'

const WidgetContainer = styled(Card, {
	shouldForwardProp: prop => prop !== 'color',
})<{ color?: 'active' | 'main' | 'redy' }>`
	height: 160px;
	width: 180px;
	overflow: auto;
	background-color: ${({ theme, color }) =>
		color === 'active'
			? theme.palette.warning.main
			: color === 'redy'
				? theme.palette.success.main
				: theme.palette.primary.main};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(0.5)};
	@media (max-width: 768px) {
		width: 100%;
	}
`

const ButtonContainer = styled(Box)`
	padding: 4px;
	border-radius: 24px;
	margin-top: 12px;
	background-color: ${({ theme }) => alpha(theme.palette.secondary.main, 0.6)};
`
