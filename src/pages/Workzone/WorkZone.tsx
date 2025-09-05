import { memo, useEffect } from 'react'
import styled from '@emotion/styled'
import { alpha, Box, Typography } from '@mui/material'

import { CardService } from '@buisness'
import { Card } from '@common'
import { useResponsiveDisplay } from '@utils'

import { getLinksGrouped, getServices } from './data'

import type { LinkItem } from './model'

export const WorkZone = memo(() => {
	const isMobile = useResponsiveDisplay(1051)

	const getAuthToken = () => {
		const user = localStorage.getItem(`oidc.user:https://sso.bpm.lanit/auth/realms/testing:super-app`)

		if (user) {
			const { access_token } = JSON.parse(user)
			console.log(access_token)
			return `Bearer ${String(access_token)}`
		}
		return ''
	}

	useEffect(() => {
		fetch('/api/feature-toggle', {
			headers: {
				'Content-Type': 'application/json',
				Authorization: getAuthToken(),
			},
		})
	}, [])

	return (
		<Wrapper display="flex" flexDirection="column" gap={2}>
			<ServicesContainer>
				<Typography color="text.secondary" variant="text_md_regular">
					Jira
				</Typography>
				<TasksContainer>
					<Block />
					<Block />
					<Block />
					<Block />
					<Block />
					<Block />
				</TasksContainer>
			</ServicesContainer>
			<ServicesContainer>
				<Typography color="text.secondary" variant="text_md_regular">
					Сервисы компании
				</Typography>
				<Container>
					{getServices(isMobile).map(service => (
						<CardService
							key={service.title}
							backgroundImage={service.backgroundImage}
							desc={service.desc}
							icon={service.icon}
							id={service.id}
							isLarge={service.isLarge}
							status={service.status}
							title={service.title}
						/>
					))}
				</Container>
			</ServicesContainer>
			{Object.entries(getLinksGrouped()).map(([categoryKey, groupLinks]) => (
				<ServicesContainer key={categoryKey}>
					<Typography color="text.secondary" variant="text_md_regular">
						{groupLinks.categoryTitle}
					</Typography>
					<LinkContainer>
						{groupLinks.links.map((link: LinkItem) => (
							<CardService
								key={link.id}
								backgroundImage={link.backgroundImage}
								desc={link.desc}
								icon={link.icon}
								title={link.title}
							/>
						))}
					</LinkContainer>
				</ServicesContainer>
			))}
		</Wrapper>
	)
})

WorkZone.displayName = 'WorkZone'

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
	grid-template-rows: 200px 20px 200px;
	gap: ${({ theme }) => theme.spacing(1)};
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

const ServicesContainer = styled(Card)`
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.05)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`

const LinkContainer = styled(Box)`
	width: 100%;
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
	grid-template-rows: auto;
	gap: ${({ theme }) => theme.spacing(1)};
	@media (max-width: 1050px) {
		grid-template-columns: 1fr 1fr 1fr;
		grid-template-rows: auto;
	}
	@media (max-width: 670px) {
		grid-template-columns: 1fr;
		grid-template-rows: 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
