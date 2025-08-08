import { memo } from 'react'
import styled from '@emotion/styled'
import { useLingui } from '@lingui/react'
import { alpha, Box, Typography } from '@mui/material'

import { CardService } from '@buisness'
import { Card } from '@common'
import { useResponsiveDisplay } from '@utils'

import { getServices } from './data'

export const WorkZone = memo(() => {
	useLingui()
	const isMobile = useResponsiveDisplay(1051)

	return (
		<Wrapper display="flex" flexDirection="column" gap={2}>
			<ServicesContainer>
				<Typography variant="text_lg_bold">Jira</Typography>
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
				<Typography variant="text_lg_bold">Confluence</Typography>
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
				<Typography variant="text_lg_bold">Bitbucket</Typography>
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
