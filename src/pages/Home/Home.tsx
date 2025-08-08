import { memo } from 'react'
import EmailIcon from '@mui/icons-material/Email'
import LocationPinIcon from '@mui/icons-material/LocationPin'
import TelegramIcon from '@mui/icons-material/Telegram'
import { Box, Button, IconButton, List, styled, Typography } from '@mui/material'

import { ListItem } from '@common'
import { useResponsiveDisplay } from '@utils'

import { category, filtersNews, getNewsData, navigationData } from './data'
import { NewsCard } from './section'

export const Home = memo(() => {
	const isMobile = useResponsiveDisplay(1051)
	const newsData = getNewsData(isMobile)

	return (
		<ContainerRow>
			<FilterNews>
				<ListContainer>
					{category.map(item => (
						<ListItem key={item.id} icon={item.icon} isCustom>
							<Typography variant={isMobile ? 'text_xs_semibold' : 'text_sm_semibold'}>
								{item.title}
							</Typography>
						</ListItem>
					))}
				</ListContainer>
			</FilterNews>
			<FiltersWithNews>
				<Filters>
					{filtersNews.map(item => (
						<ActionButton key={item.title}>
							<Typography
								color="primary"
								sx={{ cursor: 'pointer' }}
								variant={isMobile ? 'text_xs_semibold' : 'text_sm_semibold'}
							>
								# {item.title}
							</Typography>
						</ActionButton>
					))}
				</Filters>
				<NewsContainer>
					{newsData.map(newsItem => (
						<NewsCard
							key={newsItem.id}
							content={newsItem.content}
							date={newsItem.date}
							img={newsItem.img}
							size={newsItem.size}
							title={newsItem.title}
							type={newsItem.type}
						/>
					))}
				</NewsContainer>
			</FiltersWithNews>
			<Box>
				<ListContainer>
					{navigationData.map(item => (
						<ListItem key={item.id} icon={item.icon} isCustom>
							<Typography variant={isMobile ? 'text_xs_semibold' : 'text_sm_semibold'}>
								{item.title}
							</Typography>
						</ListItem>
					))}
					<IconsContainer>
						{iconButtons.map(({ label, IconComponent }) => (
							<IconButton key={label} aria-label={label} onClick={() => null}>
								<IconComponent />
							</IconButton>
						))}
					</IconsContainer>
				</ListContainer>
			</Box>
		</ContainerRow>
	)
})

Home.displayName = 'Home'

// Predefined icons
const iconButtons = [
	{ label: 'Telegram', IconComponent: TelegramIcon },
	{ label: 'Mail', IconComponent: EmailIcon },
	{ label: 'Location', IconComponent: LocationPinIcon },
]

const Filters = styled(Box)`
	display: flex;
	white-space: nowrap;
	flex-wrap: wrap;
	width: 100%;
	justify-content: center;
`

const FiltersWithNews = styled(Box)`
	display: flex;
	flex-direction: column;
	width: 100%;
	gap: ${({ theme }) => theme.spacing(1)};
`

const ContainerRow = styled(Box)`
	position: relative;
	display: flex;
	gap: ${({ theme }) => theme.spacing(1)};
	@media (max-width: 1000px) {
		flex-direction: column-reverse;
	}
`
const NewsContainer = styled(Box)`
	width: 100%;
	gap: ${({ theme }) => theme.spacing(1)};
	display: grid;
	grid-template-columns: 1fr 1fr 1fr;
	grid-auto-rows: minmax(200px, auto);
	@media (max-width: 1250px) {
		grid-template-columns: 1fr 1fr;
	}
	@media (max-width: 600px) {
		grid-template-columns: 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
const ListContainer = styled(List)`
	position: sticky;
	top: 0;
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
	white-space: nowrap;

	& > * {
		height: 60px;
		cursor: pointer;
	}

	@media (max-width: 1000px) {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		width: 100%;
		gap: ${({ theme }) => theme.spacing(1)};
		& > * {
			width: 100%;
			min-width: 150px;
		}
	}

	@media (max-width: 700px) {
		/* Adjust to 2 columns on smaller screens */
		grid-template-columns: repeat(3, 1fr);
	}

	@media (max-width: 600px) {
		/* Adjust to 2 columns on smaller screens */
		grid-template-columns: repeat(2, 1fr);
	}
`
const IconsContainer = styled(Box)`
	display: flex;
	justify-content: flex-start;
	height: fit-content;
	@media (max-width: 1000px) {
		display: none;
	}
`
const FilterNews = styled(Box)`
	@media (max-width: 1050px) {
		display: none;
	}
`

export const ActionButton = styled(Button)`
	text-transform: unset;
	white-space: nowrap;
	padding: 12px;
`
