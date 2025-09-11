import { memo } from 'react'
import { Box, styled } from '@mui/material'

import { CardService, CardTask } from '@buisness'

import { getMainLinks, getServicesLinks, party } from './mockData'

export const Home = memo(() => (
	<PageContainer>
		<Box display="flex" gap={2}>
			{party.map(item => (
				<CardTask
					key={item.id}
					date={item.date}
					desc={item.desc}
					status={item.status}
					statusColor=""
					title={item.title}
					deadline
				/>
			))}
		</Box>
		<Container>
			{getMainLinks().map(link => (
				<Box key={link.id} sx={{ position: 'relative', height: '100%' }}>
					<CardService
						backgroundImage={link.backgroundImage}
						desc={link.desc}
						href={link.link}
						title={link.title}
					/>
				</Box>
			))}
		</Container>
		<ServicesContainer>
			{getServicesLinks().map(link => (
				<Box key={link.id} sx={{ position: 'relative', height: '100%' }}>
					<CardService
						backgroundImage={link.backgroundImage}
						desc={link.desc}
						href={link.link}
						icon={link.icon}
						title={link.title}
					/>
				</Box>
			))}
		</ServicesContainer>
	</PageContainer>
))

Home.displayName = 'Home'

const PageContainer = styled(Box)`
	position: relative;
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
	@media (max-width: 1000px) {
		flex-direction: column-reverse;
	}
`

const Container = styled(Box)`
	width: 100%;
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
	grid-template-rows: auto;
	gap: ${({ theme }) => theme.spacing(1)};
	align-items: stretch;
	justify-items: stretch;
	@media (max-width: 1050px) {
		grid-template-columns: 1fr 1fr 1fr;
	}
	@media (max-width: 670px) {
		grid-template-columns: 1fr;
		grid-template-rows: 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`

const ServicesContainer = styled(Box)`
	width: 100%;
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
	grid-template-rows: auto;
	gap: ${({ theme }) => theme.spacing(1)};
	align-items: stretch;
	justify-items: stretch;
	@media (max-width: 1050px) {
		grid-template-columns: 1fr 1fr 1fr;
	}
	@media (max-width: 670px) {
		grid-template-columns: 1fr;
		grid-template-rows: 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
