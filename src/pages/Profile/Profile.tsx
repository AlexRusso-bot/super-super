import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import { IepWidget } from '@pages/Profile/IepWidget'

import { AnnualBonusWidget } from './AnnualBonusWidget'
import { BirthdaysWidget } from './BirthdaysWidget'
import { exampleProfile, ClanWidget } from './ClanWidget'
import { companyGoals, CompanyGoalsWidget } from './CompanyGoalsWidget'
import { CompanyInfoWidget } from './CompanyInfoWidget'
import { DailyMoodWidget } from './DailyMoodWidget'
import { MoodAnalyticsWidget } from './MoodAnalyticsWidget'
import { myActivities, MyActivitiesWidget } from './MyActivitiesWidget'
import { myTasks, MyTasksWidget } from './MyTasksWidget'
import { ReviewTrackerWidget } from './ReviewTrackerWidget/ReviewTrackerWidget'
import { mockTeam, TeamOrgWidget } from './TeamWidget'
import { VacationWidget } from './VacationWidget'

export const Profile = memo(() => (
	<PageWrapper>
		<MyActivitiesWidget myActivities={myActivities} />
		<LeftColumn>
			<ClanWidget data={exampleProfile} canEdit />
			<TeamOrgWidget manager={mockTeam[0]} members={mockTeam} teamName="DES • Frontend" />
			<BirthdaysWidget members={mockTeam} />
			<MyTasksWidget myTasks={myTasks} />
			<IepWidget data={exampleProfile} />
			<CompanyInfoWidget averageAge={31} averageTenure={3.4} employeeCount={500} />
			<ReviewTrackerWidget dayLastReview={333} />
			<DailyMoodWidget />
			<MoodAnalyticsWidget /> 

			<VacationWidget />

			<CompanyGoalsWidget
				currentQuarter={companyGoals.currentQuarter}
				goal={companyGoals.goal}
				period={companyGoals.period}
				progress={companyGoals.progress}
			/>
			<AnnualBonusWidget accrualDate="Апрель 2026" sum="10 000" />
		</LeftColumn>
	</PageWrapper>
))

Profile.displayName = 'Profile'

const PageWrapper = styled(Box)`
	display: flex;
	flex-wrap: wrap;
	gap: ${({ theme }) => theme.spacing(1)};
	padding-bottom: 40px;
	width: calc(100% - ${({ theme }) => theme.spacing(12)});
	@media (max-width: 768px) {
		flex-direction: column;
		width: calc(100% - ${({ theme }) => theme.spacing(4)});
	}
`

const LeftColumn = styled(Box)`
	width: 100%;
	display: flex;
	flex-wrap: wrap;
	gap: ${({ theme }) => theme.spacing(1)};
	flex: 1;
	@media (max-width: 768px) {
		flex-direction: column;
	}
`
