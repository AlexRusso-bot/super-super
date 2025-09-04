import styled from '@emotion/styled'
import { Box, Typography } from '@mui/material'

import { WidgetContainer } from '@common'

import { BalanceCard, RecomendationCard, RequestForm } from './components'
import { VacationColleagues } from './components/VacationColleagues'
import {
	balanceFixture,
	recommendations,
	substitutesOptions,
	vacationColleagues,
	vacationOptions,
} from './mockData'

import type { PtoBalance } from './model'

interface Props {
	initialBalance?: PtoBalance
}

export const VacationWidget = ({ initialBalance = balanceFixture }: Props) => (
	<WidgetContainer>
		<Typography variant="text_lg_bold">Отпуск</Typography>
		<RecomendationContainer>
			<BalanceCard balance={initialBalance} />
			<VacationColleagues colleagues={vacationColleagues} />
		</RecomendationContainer>
		<Section>
			<Typography variant="text_md_regular">Рекомендации</Typography>
			<RecomendationContainer>
				{recommendations.map(item => (
					<RecomendationCard
						key={item.id}
						date={item.date}
						daysCount={item.daysCount}
						iconType={item.iconType}
						progress={item?.progress}
						status={item.status}
						title={item.title}
						backgroundImage
					/>
				))}
			</RecomendationContainer>
		</Section>
		<Section>
			<Typography variant="text_md_regular">Оформи заявку</Typography>
			<RequestForm substitutesOptions={substitutesOptions} vacationOptions={vacationOptions} />
		</Section>
	</WidgetContainer>
)

const Section = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
`
const RecomendationContainer = styled(Box)`
	display: flex;
	gap: ${({ theme }) => theme.spacing(2)};
	@media (max-width: 768px) {
		flex-direction: column;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
