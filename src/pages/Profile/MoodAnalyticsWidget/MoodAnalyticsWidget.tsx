import { Box, Typography } from '@mui/material'

import { WidgetContainer } from '@common'

import { LineChart } from './components'

export const MoodAnalyticsWidget = () => (
	<WidgetContainer>
		<Typography color="text.secondary" variant="text_md_regular">
			График настроения
		</Typography>
		<Box height={290} overflow="hidden" width={600}>
			<LineChart />
		</Box>
	</WidgetContainer>
)

MoodAnalyticsWidget.displayName = 'MoodAnalyticsWidget'
