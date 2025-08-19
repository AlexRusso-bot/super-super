import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import { AnnualBonusWidget } from './AnnualBonusWidget'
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
		<LeftColumn>
			<ClanWidget data={exampleProfile} canEdit />
			<MyActivitiesWidget myActivities={myActivities} />
			<CompanyInfoWidget averageAge={31} averageTenure={3.4} employeeCount={500} />
			<ReviewTrackerWidget dayLastReview={333} />
			<DailyMoodWidget />
			<MoodAnalyticsWidget />
			<TeamOrgWidget manager={mockTeam[0]} members={mockTeam} teamName="DES • Frontend" />
			<VacationWidget />
		</LeftColumn>

		<RightColumn>
			<MyTasksWidget myTasks={myTasks} />
			<CompanyGoalsWidget
				currentQuarter={companyGoals.currentQuarter}
				goal={companyGoals.goal}
				period={companyGoals.period}
				progress={companyGoals.progress}
			/>
			<AnnualBonusWidget accrualDate="Апрель 2026" sum="10 000" />
		</RightColumn>
	</PageWrapper>
))

Profile.displayName = 'Profile'

const PageWrapper = styled(Box)`
	display: flex;
	// flex-direction: column;
	flex-wrap: wrap;
	gap: ${({ theme }) => theme.spacing(3)};
	padding-bottom: 40px;
`

const LeftColumn = styled(Box)`
	display: flex;
	flex-wrap: wrap;
	gap: ${({ theme }) => theme.spacing(3)};
	flex: 1;
`

const RightColumn = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(2)};
`
