import { Box, Typography } from '@mui/material'

import { WidgetContainer } from '@common'

import { LineChart } from './components'

export const MoodAnalyticsWidget = () => (
	<WidgetContainer>
		<Typography variant="text_lg_bold">График настроения</Typography>
		<Box height={290} overflow="hidden" width={600}>
			<LineChart />
		</Box>
	</WidgetContainer>
)

MoodAnalyticsWidget.displayName = 'MoodAnalyticsWidget'
