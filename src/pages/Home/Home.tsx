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

import type { Service } from '@models'

export const Home = memo(() => {
	useLingui()

	const services: Service[] = [
		{
			id: 'clan',
			title: t`Clan`,
			desc: t`A centralized directory of all company employees with contact information.`,
			icon: <Icon alt="Clan" src={clan} />,
			isActive: false,
		},
		{
			id: 'hurma',
			title: t`Hurma`,
			desc: t`An internal evaluation tool where employees provide feedback on colleagues they’ve worked with.`,
			icon: <Icon alt="Hurma" src={hurma} />,
			isActive: false,
		},
		{
			id: 'pampa',
			title: t`Pampa`,
			desc: t`A project management system that provides visibility into projects and team members.`,
			icon: <Icon alt="Pampa" src={pampa} />,
			isActive: false,
		},
		{
			id: 'rooms',
			title: t`Rooms`,
			desc: t`A meeting room booking system with real-time schedules for rooms 634 and 637.`,
			icon: <Icon alt="Rooms" src={rooms} />,
			isActive: false,
		},
		{
			id: 'alba',
			title: t`Alba`,
			desc: t`A frontend template project that documents architecture, tech stack, CI/CD setup.`,
			icon: <Icon alt="Alba" src={alba} />,
			isActive: true,
		},
		{
			id: 'timesheet',
			title: t`Timesheet`,
			desc: t`A mobile-friendly extension of the Pampa system, designed for quick and convenient timesheet submissions on the go.`,
			icon: <Icon alt="Timesheet" src={timesheet} />,
			isActive: false,
		},
		{
			id: 'bpmshop',
			title: t`BPMShop`,
			desc: t`Merch Merch Merch Merch Merch Merch Merch Merch Merch Merch Merch`,
			icon: <Icon alt="Timesheet" src={timesheet} />,
			isActive: false,
		},
	]

	return (
		<Container>
			{services.map(service => (
				<CardService
					key={service.title}
					desc={service.desc}
					icon={service.icon}
					id={service.id}
					isActive={service.isActive}
					title={service.title}
				/>
			))}
		</Container>
	)
})

Home.displayName = 'Home'

const Container = styled(Box)`
	width: 100%;
	padding-bottom: 40px;
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
	gap: ${({ theme }) => theme.spacing(2)};
	@media (max-width: 960px) {
		grid-template-columns: 1fr;
	}
`

const Icon = styled('img')`
	width: 80px;
	height: 80px;
	object-fit: contain;
`
