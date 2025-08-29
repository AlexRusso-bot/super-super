import { useState } from 'react'
import CakeIcon from '@mui/icons-material/Cake'
import GroupsIcon from '@mui/icons-material/Groups'
import PendingActionsIcon from '@mui/icons-material/PendingActions'
import { Box, styled, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'

import { Card, WidgetContainer } from '@common'

import { CompanyInfoCard, EmployeeRolesChart, RegionsPieChart } from './components'
import { colors, employeeGrades, employeeSpecializations, regions } from './mockData'
import { getPeopleLabel, getYearsLabel } from './utils'

interface Props {
	employeeCount: number
	averageAge: number
	averageTenure: number
}

export const CompanyInfoWidget = ({ averageAge, averageTenure, employeeCount }: Props) => {
	const [type, setType] = useState('grade')

	const handleTypeChange = (_: React.MouseEvent<HTMLElement>, newType: string | null) => {
		if (newType !== null) {
			setType(newType)
		}
	}

	return (
		<WidgetContainer>
			<Typography variant="text_lg_bold">Информация о сотрудниках компании</Typography>
			<CardsContainer display="flex" gap={2}>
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
			</CardsContainer>
			<ToggleButtonGroupStyled
				color="primary"
				size="small"
				value={type}
				exclusive
				fullWidth
				onChange={handleTypeChange}
			>
				<ToggleButton value="grade">Грейды</ToggleButton>
				<ToggleButton value="specialization">Специализации</ToggleButton>
				<ToggleButton value="region">Регионы</ToggleButton>
			</ToggleButtonGroupStyled>
			<ChartContainer>
				{type === 'grade' && <EmployeeRolesChart colors={colors} data={employeeGrades} />}
				{type === 'specialization' && (
					<EmployeeRolesChart colors={colors} data={employeeSpecializations} />
				)}
				{type === 'region' && <RegionsPieChart colors={colors} data={regions} />}
			</ChartContainer>
		</WidgetContainer>
	)
}

CompanyInfoWidget.displayName = 'CompanyInfoWidget'

const ChartContainer = styled(Card)`
	height: 350px;
	background-color: ${({ theme }) => theme.palette.secondary.main};
`
const CardsContainer = styled(Box)`
	display: flex;
	gap: ${({ theme }) => theme.spacing(2)};
	@media (max-width: 768px) {
		max-width: 100%;
		flex-direction: column;
	}
`

const ToggleButtonGroupStyled = styled(ToggleButtonGroup)`
	& .MuiToggleButton-root {
		${({ theme }) => theme.typography.text_sm_regular};
		text-transform: none;
	}
`
