import { Box, styled, Typography } from '@mui/material'

import { CardTask } from '@buisness'
import { WidgetContainer } from '@common'

import { getTypeColor } from './utils'

import type { MyActivitie } from './model'

export const MyActivitiesWidget = ({ myActivities }: { myActivities: MyActivitie[] }) => (
	<WidgetContainer>
		<Typography color="text.secondary" variant="text_md_regular">
			Активности
		</Typography>
		<ActivitiesContainer>
			{myActivities.map(activitie => (
				<CardTask
					key={activitie.id}
					dedline={activitie.dedline}
					links={[activitie.service]}
					status={activitie.type}
					statusColor={getTypeColor(activitie.type)}
					title={activitie.title}
				/>
			))}
		</ActivitiesContainer>
	</WidgetContainer>
)

MyActivitiesWidget.displayName = 'MyActivitiesWidget'

const ActivitiesContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`
