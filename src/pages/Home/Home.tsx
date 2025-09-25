import { memo } from 'react'
import { alpha, Box, styled, Typography } from '@mui/material'

import { CardLink, CardService, CardTask } from '@buisness'

import { getMainLinks, getServicesLinks, party } from './mockData'

export const Home = memo(() => (
	<CenterContainer>
		<Banner>
			<CenterContainer>
				<BannerContainer>
					<Typography variant="header_md_bold">Добро пожаловать, Иван</Typography>
				</BannerContainer>
			</CenterContainer>
		</Banner>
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
			<ServicesContainer>
				{getServicesLinks().map(link => (
					<Box key={link.id} sx={{ position: 'relative', width: '100%' }}>
						<CardService
							backgroundImage={link.backgroundImage}
							href={link.link}
							icon={link.icon}
							title={link.title}
						/>
					</Box>
				))}
			</ServicesContainer>
			<Container>
				{getMainLinks().map(link => (
					<Box key={link.id} sx={{ position: 'relative', boxSizing: "border-box" }}>
						<CardLink
							backgroundImage={link.backgroundImage}
							desc={link.desc}
							href={link.link}
							title={link.title}
						/>
					</Box>
				))}
			</Container>
		</PageContainer>
	</CenterContainer>
))

Home.displayName = 'Home'

const Banner = styled(Box)`
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
	height: 100px;
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
`

const CenterContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	width: 100%;
	gap: ${({ theme }) => theme.spacing(1)};
	background-color: rgb(0,0,0,0.1);
	@media (max-width: 1000px) {
		flex-direction: column-reverse;
	}
`

const BannerContainer = styled(Box)`
	display: flex;
	justify-content: flex-start;
	align-items: center;
	width: 1200px;
	gap: ${({ theme }) => theme.spacing(1)};
	@media (max-width: 1000px) {
		flex-direction: column-reverse;
	}
`

const PageContainer = styled(Box)`
	position: relative;
	display: flex;
	width: 1200px;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
	@media (max-width: 1000px) {
		flex-direction: column-reverse;
	}
`

const Container = styled(Box)`
	width: 100%;
	box-sizing: border-box;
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
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
	grid-template-rows: auto;
	gap: ${({ theme }) => theme.spacing(1)};
	align-items: stretch;
	justify-items: stretch;
	@media (max-width: 1050px) {
		grid-template-columns: 1fr 1fr 1fr 1fr;
	}
	@media (max-width: 670px) {
		grid-template-columns: 1fr 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
