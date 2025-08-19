import styled from '@emotion/styled'
import { Box, Typography } from '@mui/material'

import { CardTask } from '@buisness'
import { WidgetContainer } from '@common'

import { getStatusColor } from './utils'

import type { MyTask } from './model'

export const MyTasksWidget = ({ myTasks }: { myTasks: MyTask[] }) => (
	<WidgetContainer maxHeight="600">
		<Typography color="text.secondary" variant="text_md_regular">
			Личные задачи
		</Typography>
		<TasksContainer>
			{myTasks.map(task => (
				<CardTask
					key={task.id}
					dedline={task.dedline}
					links={task.links}
					priority={task.priority}
					progress={task?.progress}
					status={task.status}
					statusColor={getStatusColor(task.status)}
					title={task.title}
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
