import styled from '@emotion/styled'
import Addcon from '@mui/icons-material/Add'
import { Box, IconButton as IconButtonMui, Tooltip, Typography } from '@mui/material'

import { CardTask } from '@buisness'
import { WidgetContainer } from '@common'

import { getStatusColor } from './utils'

import type { MyTask } from './model'

export const MyTasksWidget = ({ myTasks }: { myTasks: MyTask[] }) => (
	<WidgetContainer maxHeight="600">
		<Header>
			<Typography variant="text_lg_bold">Личные задачи</Typography>
			<Tooltip title="Добавить задачу">
				<IconButton aria-label="Добавить коллег в список" size="small">
					<Addcon fontSize="small" />
				</IconButton>
			</Tooltip>
		</Header>
		<TasksContainer>
			{myTasks.map(task => (
				<CardTask
					key={task.id}
					created={task.created}
					deadline={task.deadline}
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

const Header = styled(Box)`
	display: flex;
	width: 100%;
	justify-content: space-between;
	align-items: center;
`

const IconButton = styled(IconButtonMui)`
	background-color: ${({ theme }) => theme.palette.secondary.main};
`
