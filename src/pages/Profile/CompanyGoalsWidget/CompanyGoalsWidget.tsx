import { Box, Typography } from '@mui/material'

import { WidgetContainer } from '@common'

import { CircularProgress } from './components'

interface Props {
	goal: string
	progress: number
	period: string
	currentQuarter: string
}

export const CompanyGoalsWidget = ({ goal, progress, period, currentQuarter }: Props) => (
	<WidgetContainer>
		<Typography color="text.secondary" variant="text_md_regular">
			Цели компании
		</Typography>
		<Box display="flex" gap={2}>
			<CircularProgress value={progress} />
			<Box>
				<Typography maxWidth={170} variant="header_md_bold">
					{goal} ₽
				</Typography>
				<Box alignItems="center" display="flex" gap={1}>
					<Typography color="text.secondary" variant="text_sm_regular">
						Период
					</Typography>
					<Typography variant="text_md_regular">{period}</Typography>
				</Box>
				<Box display="flex" gap={1}>
					<Typography alignItems="center" color="text.secondary" variant="text_sm_regular">
						Текущий квартал
					</Typography>
					<Typography variant="text_md_regular">{currentQuarter}</Typography>
				</Box>
			</Box>
		</Box>
	</WidgetContainer>
)

CompanyGoalsWidget.displayName = 'CompanyGoalsWidget'
