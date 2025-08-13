import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import { exampleProfile, ClanWidget } from './ClanWidget'
import { mockTeam, TeamOrgWidget } from './TeamWidget'
import { VacationWidget } from '@pages/Profile/VacationWidget/VacationWidget.tsx'

export const Profile = memo(() => (
	<PageWrapper>
		<ClanWidget data={exampleProfile} canEdit />
		<TeamOrgWidget
			manager={mockTeam[0]}
			members={mockTeam}
			teamName="DES • Frontend"
		/>
		<VacationWidget/>
	</PageWrapper>
))

Profile.displayName = 'Profile'

const PageWrapper = styled(Box)`
	display: flex;
	flex-wrap: wrap;
	gap: ${({ theme }) => theme.spacing(3)};
	padding-bottom: 40px;
`
