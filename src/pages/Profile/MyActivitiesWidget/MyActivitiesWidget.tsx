import { Box, styled, Typography } from '@mui/material'

import { CardTask } from '@buisness'
import { WidgetContainer } from '@common'

import { getTypeColor } from './utils'

import type { MyActivity } from './model'

export const MyActivitiesWidget = ({ myActivities }: { myActivities: MyActivity[] }) => (
	<WidgetContainer>
		<Typography variant="text_lg_bold">Активности</Typography>
		<ActivitiesContainer>
			{myActivities.map(activity => (
				<CardTask
					key={activity.id}
					backgroundImage={activity.backgroundImage}
					created={activity.created}
					deadline={activity.deadline}
					links={[activity.service]}
					status={activity.type}
					statusColor={getTypeColor(activity.type)}
					title={activity.title}
				/>
			))}
		</ActivitiesContainer>
	</WidgetContainer>
)

MyActivitiesWidget.displayName = 'MyActivitiesWidget'

const ActivitiesContainer = styled(Box)`
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
	overflow: hidden;

	@media (max-width: 768px) {
		width: 100%;
		flex-direction: column;
	}
`
