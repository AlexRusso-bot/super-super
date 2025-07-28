import { memo } from 'react'
import styled from '@emotion/styled'
import { t } from '@lingui/core/macro'
import { useLingui } from '@lingui/react'
import { Box } from '@mui/material'

import alba from '@assets/alba.png'
import clan from '@assets/clan.png'
import hurma from '@assets/hurma.png'
import pampa from '@assets/pampa.png'
import rooms from '@assets/rooms.png'
import timesheet from '@assets/timesheet.png'
import { CardService } from '@buisness'

export const Home = memo(() => {
	useLingui()

	const services = [
		{
			title: t`Clan`,
			desc: t`A centralized directory of all company employees, including organizational structure, team-based grouping, contact information, and profile photos.`,
			icon: <Icon alt="Clan" src={clan} />,
		},
		{
			title: t`Hurma`,
			desc: t`An internal evaluation tool where employees provide feedback on colleagues they’ve worked with. Each completed form contributes to individual assessments that influence future planning and development.`,
			icon: <Icon alt="Hurma" src={hurma} />,
		},
		{
			title: t`Pampa`,
			desc: t`A project management system that provides visibility into projects and team members. It includes weekly timesheet submissions for internal reporting and accountability.`,
			icon: <Icon alt="Pampa" src={pampa} />,
		},
		{
			title: t`Rooms`,
			desc: t`A meeting room booking system with real-time schedules for rooms 634 and 637. Employees can reserve time slots up to one week in advance. Don’t forget to accept the invitation via email!`,
			icon: <Icon alt="Rooms" src={rooms} />,
		},
		{
			title: t`Alba`,
			desc: t`A frontend template project that documents architecture, tech stack, CI/CD setup, and showcases examples of theme usage. Serves as a foundation for consistent and scalable development.`,
			icon: <Icon alt="Alba" src={alba} />,
		},
		{
			title: t`Timesheet`,
			desc: t`A mobile-friendly extension of the Pampa system, designed for quick and convenient timesheet submissions on the go.`,
			icon: <Icon alt="Timesheet" src={timesheet} />,
		},
	]

	return (
		<Container>
			{services.map(service => (
				<CardService
					key={service.title}
					desc={service.desc}
					icon={service.icon}
					title={service.title}
				/>
			))}
		</Container>
	)
})

Home.displayName = 'Home'

const Container = styled(Box)`
	display: flex;
	flex-wrap: wrap;
	width: 100%;
	gap: ${({ theme }) => theme.spacing(2)};
		padding-bottom: 40px;
`

const Icon = styled('img')`
	width: 80px;
	height: 80px;
	object-fit: contain;
`
