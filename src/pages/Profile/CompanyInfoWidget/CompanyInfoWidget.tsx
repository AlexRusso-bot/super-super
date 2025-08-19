import CakeIcon from '@mui/icons-material/Cake'
import GroupsIcon from '@mui/icons-material/Groups'
import PendingActionsIcon from '@mui/icons-material/PendingActions'
import { Box, Typography } from '@mui/material'

import { WidgetContainer } from '@common'

import { CompanyInfoCard, EmployeeRolesChart } from './components'
import { getPeopleLabel, getYearsLabel } from './utils'

interface Props {
	employeeCount: number
	averageAge: number
	averageTenure: number
}

export const CompanyInfoWidget = ({ averageAge, averageTenure, employeeCount }: Props) => (
	<WidgetContainer>
		<Typography color="text.secondary" variant="text_md_regular">
			Информация о сотрудниках компании
		</Typography>
		<Box display="flex" gap={2}>
			<CompanyInfoCard
				icon={<GroupsIcon />}
				label="Количество сотрудников"
				value={getPeopleLabel(employeeCount)}
			/>
			<CompanyInfoCard
				icon={<CakeIcon />}
				label="Средний возраст"
				value={getYearsLabel(averageAge)}
			/>
			<CompanyInfoCard
				icon={<PendingActionsIcon />}
				label="Средний стаж"
				value={getYearsLabel(averageTenure)}
			/>
		</Box>
		<Box height={400}>
			<EmployeeRolesChart />
		</Box>
	</WidgetContainer>
)

CompanyInfoWidget.displayName = 'CompanyInfoWidget'
