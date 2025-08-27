import styled from '@emotion/styled'
import { Box, Typography } from '@mui/material'

import { CardTask } from '@buisness'
import { WidgetContainer } from '@common'

import { getStatusColor } from './utils'

import type { MyTask } from './model'

export const MyTasksWidget = ({ myTasks }: { myTasks: MyTask[] }) => (
	<WidgetContainer maxHeight="600">
		<Typography variant="text_lg_bold">
			Личные задачи
		</Typography>
		<TasksContainer>
			{myTasks.map(task => (
				<CardTask
					key={task.id}
					created={task.created}
					deadline={task.deadline}
					links={task.links}
					progress={task?.progress}
					status={task.status}
					statusColor={getStatusColor()}
					title={task.title}
					backgroundImage
				/>
			))}
		</TasksContainer>
	</WidgetContainer>
)

MyTasksWidget.displayName = 'MyTasksWidget'

const TasksContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`
