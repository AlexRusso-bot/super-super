import { memo } from 'react'
import styled from '@emotion/styled'
import { t } from '@lingui/core/macro'
import { useLingui } from '@lingui/react'
import { Box, Typography } from '@mui/material'

import alba from '@assets/alba.png'
import backgroundAlba from '@assets/alba_line.svg'
import clan from '@assets/clan.png'
import backgroundClan from '@assets/clan_line.svg'
import hurma from '@assets/hurma.png'
import backgroundHurma from '@assets/hurma_line.svg'
import pampa from '@assets/pampa.png'
import backgroundPampa from '@assets/pampa_line.svg'
import rooms from '@assets/rooms.png'
import backgroundRooms from '@assets/rooms_line.svg'
import timesheet from '@assets/timesheet.png'
import backgroundTimesheet from '@assets/timesheet_line.svg'
import { CardService } from '@buisness'
import { Card } from '@common'
import { useResponsiveDisplay } from '@utils'

import type { Service } from '@models'

export const Workzone = memo(() => {
	useLingui()
	const isMobile = useResponsiveDisplay(1051)

	const services: Service[] = [
		{
			id: 'rooms',
			title: t`Rooms`,
			desc: t`A meeting room booking system with real-time schedules for rooms 634 and 637.`,
			icon: <Icon alt="Rooms" src={rooms} />,
			backgroundImage: <Background alt="Rooms" src={backgroundRooms} />,
		},
		{
			id: 'hurma',
			title: t`Hurma`,
			desc: t`An internal evaluation tool where employees provide feedback on colleagues they’ve worked with.`,
			icon: <Icon alt="Hurma" src={hurma} />,
			backgroundImage: <Background alt="Hurma" src={backgroundHurma} />,
		},
		{
			id: 'pampa',
			title: t`Pampa`,
			desc: t`A project management system that provides visibility into projects and team members.`,
			icon: <Icon alt="Pampa" isLarge={!isMobile} src={pampa} />,
			backgroundImage: <Background alt="Pampa" src={backgroundPampa} />,
			isLarge: !isMobile,
		},
		{
			id: 'clan',
			title: t`Clan`,
			desc: t`A centralized directory of all company employees with contact information.`,
			icon: <Icon alt="Clan" isLarge={!isMobile} src={clan} />,
			backgroundImage: <Background alt="Clan" src={backgroundClan} />,
			isLarge: !isMobile,
		},
		{
			id: 'alba',
			title: t`Alba`,
			desc: t`A frontend template project that documents architecture, tech stack, CI/CD setup.`,
			icon: <Icon alt="Alba" src={alba} />,
			backgroundImage: <Background alt="Alba" src={backgroundAlba} />,
		},
		{
			id: 'timesheet',
			title: t`Timesheet`,
			desc: t`A mobile-friendly extension of the Pampa system, designed for quick and convenient timesheet submissions on the go.`,
			icon: <Icon alt="Timesheet" src={timesheet} />,
			backgroundImage: <Background alt="Timesheet" src={backgroundTimesheet} />,
		},
		// {
		// 	id: 'bpmshop',
		// 	title: t`BPMShop`,
		// 	desc: t`Merch Merch Merch Merch Merch Merch Merch Merch Merch Merch Merch`,
		// 	icon: <Icon alt="Timesheet" src={timesheet} />,
		// 	isActive: false,
		// 	color: '#fff',
		// 	fon: 'src/assets/clan_line2.svg',
		// },
	]

	return (
		<Wrapper display="flex" flexDirection="column" gap={2}>
			<Typography variant="header_md_bold">Наши сервисы</Typography>
			<Container>
				{services.map(service => (
					<CardService
						key={service.title}
						backgroundImage={service.backgroundImage}
						desc={service.desc}
						icon={service.icon}
						id={service.id}
						isLarge={service.isLarge}
						title={service.title}
					/>
				))}
			</Container>
			<Typography variant="header_md_bold">Твои задачи в Jira</Typography>
			<TasksContainer>
				<Block />
				<Block />
				<Block />
				<Block />
				<Block />
				<Block />
			</TasksContainer>
			<Typography variant="header_md_bold">Твои Pull Requests</Typography>
			<TasksContainer>
				<Block />
				<Block />
				<Block />
				<Block />
				<Block />
				<Block />
			</TasksContainer>
			<Typography variant="header_md_bold">Статьи в Confluence</Typography>
			<TasksContainer>
				<Block />
				<Block />
				<Block />
				<Block />
				<Block />
				<Block />
			</TasksContainer>
		</Wrapper>
	)
})

Workzone.displayName = 'Workzone'

const Wrapper = styled(Box)`
	display: flex;
	flex-direction: column;
	padding-bottom: 40px;
	gap: ${({ theme }) => theme.spacing(2)};
	@media (max-width: 670px) {
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
const Container = styled(Box)`
	width: 100%;
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr;
	grid-template-rows: 150px 150px 150px;
	gap: ${({ theme }) => theme.spacing(2)};
	@media (max-width: 1050px) {
		grid-template-columns: 1fr 1fr 1fr;
		grid-template-rows: auto;
	}
	@media (min-width: 1051px) {
		& > :nth-child(3) {
			grid-column: 3 / span 2;
			grid-row: 1 / span 2;
			font: 600 48px / 60px inherit inherit;
		}

		& > :nth-child(4) {
			grid-column: 1 / span 2;
			grid-row: 2 / span 2;
			font: 600 48px / 60px inherit inherit;
		}
	}
	@media (max-width: 670px) {
		grid-template-columns: 1fr;
		grid-template-rows: 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
const Icon = styled('img', {
	shouldForwardProp: prop => prop !== 'isLarge',
})<{ isLarge?: boolean }>`
	object-fit: contain;
	width: ${({ isLarge }) => (isLarge ? `80px` : '40px')};
	height: ${({ isLarge }) => (isLarge ? `80px` : '40px')};
`
const Background = styled('img')`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	z-index: 0;
	border-radius: 24px;
`
const Block = styled(Card)`
	background-color: rgba(32, 57, 89, 0.1);
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	min-width: 300px;
	height: 100px;
`
const TasksContainer = styled(Box)`
	display: flex;
	gap: ${({ theme }) => theme.spacing(2)};
	overflow: hidden;
`
