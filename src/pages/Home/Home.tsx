import { memo } from 'react'
import DiscountIcon from '@mui/icons-material/Discount'
import Diversity1Icon from '@mui/icons-material/Diversity1'
import EmailIcon from '@mui/icons-material/Email'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import LocationPinIcon from '@mui/icons-material/LocationPin'
import SchoolIcon from '@mui/icons-material/School'
import TelegramIcon from '@mui/icons-material/Telegram'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { Box, IconButton, List, styled, Typography } from '@mui/material'

import { ListItem } from '@common'
import { useResponsiveDisplay } from '@utils'

import { NewsCard } from './section'

interface NewsItem {
	id: string
	title: string
	content: string
	size: 'large' | 'medium' | 'small'
	date: string
}

const filtersNews = [
	{ id: '1', title: 'Корпоративные события' },
	{ id: '2', title: 'Достижения и награды' },
	{ id: '3', title: 'Бизнес-новости' },
	{ id: '4', title: 'Партнерства и сотрудничество' },
	{ id: '5', title: 'Социальная ответственность' },
	{ id: '6', title: 'Командные достижения' },
	{ id: '7', title: 'Обучение и развитие' },
	{ id: '8', title: 'Внутренние обновления' },
]
const navigationData = [
	{ id: '1', icon: <DiscountIcon />, title: 'Корпоративные скидки' },
	{ id: '2', icon: <Diversity1Icon />, title: 'Соцпакет' },
	{ id: '3', icon: <FitnessCenterIcon />, title: 'Корпоративный спорт' },
	{ id: '4', icon: <SchoolIcon />, title: 'Корпоративный университет' },
	{ id: '5', icon: <TrendingUpIcon />, title: 'Цели компании' },
	{ id: '6', icon: <ThumbUpIcon />, title: 'Ценности компании' },
]

export const Home = memo(() => {
	const isMobile = useResponsiveDisplay(1051)

	const newsData: NewsItem[] = [
		{
			id: '1',
			title: 'Первая новость',
			content:
				'Это большая новость, которая занимает больше места. Размер новостям можно задать самому, пока из трех вариантов: большая, средняя и маленькая',
			size: isMobile ? 'small' : 'large',
			date: '08.08.2025',
		},
		{
			id: '2',
			title: 'Вторая новость',
			content: 'Краткое содержание второй новости. Занимает место не много и не мало.',
			size: isMobile ? 'small' : 'medium',
			date: '07.08.2025',
		},
		{
			id: '3',
			title: 'Третья новость',
			content: 'Краткое содержание третьей новости. Занимает мало места.',
			size: 'small',
			date: '06.08.2025',
		},
		{
			id: '4',
			title: 'Четвертая новость',
			content: 'Краткое содержание четвертой новости.',
			size: 'small',
			date: '01.08.2025',
		},
		{
			id: '5',
			title: 'Пятая новость',
			content: 'Краткое содержание пятой новости.',
			size: isMobile ? 'small' : 'medium',
			date: '08.07.2025',
		},
		{
			id: '6',
			title: 'Шестая новость',
			content: 'Краткое содержание четвертой новости.',
			size: 'small',
			date: '08.05.2025',
		},
		{
			id: '7',
			title: 'Седьмая новость',
			content: 'Краткое содержание четвертой новости.',
			size: 'small',
			date: '03.05.2025',
		},
		{
			id: '8',
			title: 'Восьмая новость',
			content: 'Краткое содержание четвертой новости.',
			size: 'small',
			date: '02.05.2025',
		},
		{
			id: '9',
			title: 'Девятая новость',
			content: 'Краткое содержание четвертой новости.',
			size: 'small',
			date: '01.05.2025',
		},
		{
			id: '10',
			title: 'Десятая новость',
			content: 'Краткое содержание четвертой новости.',
			size: 'small',
			date: '01.05.2025',
		},
		{
			id: '11',
			title: 'Одиннадцатая новость',
			content: 'Краткое содержание второй новости. Занимает место не много и не мало.',
			size: isMobile ? 'small' : 'medium',
			date: '07.08.2025',
		},
		{
			id: '12',
			title: 'Двенадцатая новость',
			content: 'Краткое содержание четвертой новости.',
			size: isMobile ? 'small' : 'large',
			date: '01.05.2025',
		},
	]

	return (
		<Container>
			<FilterNews>
				<ListContainer>
					{filtersNews.map(item => (
						<ListItem key={item.id} isCustom>
							<Typography variant={isMobile ? 'text_sm_semibold' : 'text_md_bold'}>
								{item.title}
							</Typography>
						</ListItem>
					))}
				</ListContainer>
			</FilterNews>
			<NewsConatainer>
				{newsData.map(newsItem => (
					<NewsCard
						key={newsItem.id}
						content={newsItem.content}
						date={newsItem.date}
						size={newsItem.size}
						title={newsItem.title}
					/>
				))}
			</NewsConatainer>
			<Box>
				<ListContainer>
					{navigationData.map(item => (
						<ListItem key={item.id} icon={item.icon} isCustom>
							<Typography variant={isMobile ? 'text_sm_semibold' : 'text_md_bold'}>
								{item.title}
							</Typography>
						</ListItem>
					))}
					<IconsContainer>
						<IconButton aria-label="Telegram" size="large" onClick={() => null}>
							<TelegramIcon sx={{ width: '30px', height: '30px' }} />
						</IconButton>
						<IconButton aria-label="Mail" size="large" onClick={() => null}>
							<EmailIcon sx={{ width: '30px', height: '30px' }} />
						</IconButton>
						<IconButton aria-label="Location" size="large" onClick={() => null}>
							<LocationPinIcon sx={{ width: '30px', height: '30px' }} />
						</IconButton>
					</IconsContainer>
				</ListContainer>
			</Box>
		</Container>
	)
})

Home.displayName = 'Home'

const Container = styled(Box)`
	margin-top: ${({ theme }) => theme.spacing(3)};
	position: relative;
	display: flex;
	gap: ${({ theme }) => theme.spacing(3)};
	@media (max-width: 1050px) {
		margin-top: 0;
		flex-direction: column-reverse;
	}
`
const NewsConatainer = styled(Box)`
	width: 100%;
	gap: ${({ theme }) => theme.spacing(3)};
	display: grid;
	grid-template-columns: 1fr 1fr 1fr;
	grid-auto-rows: minmax(200px, auto);
	@media (max-width: 1050px) {
		grid-template-columns: 1fr 1fr;
	}
	@media (max-width: 670px) {
		grid-template-columns: 1fr;
		gap: ${({ theme }) => theme.spacing(1)};
	}
`
const ListContainer = styled(List)`
	position: sticky;
	top: 0;
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(3)};
	max-width: 250px;
	& > * {
		height: 60px;
		cursor: pointer;
	}
	@media (max-width: 1050px) {
		max-width: none;
		position: relative;
		flex-direction: row;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: ${({ theme }) => theme.spacing(1)};
		& > * {
			max-width: 180px;
			width: fit-content;
		}
	}
`
const IconsContainer = styled(Box)`
	display: flex;
	justify-content: space-between;
	@media (max-width: 1050px) {
		display: none;
	}
`
const FilterNews = styled(Box)`
	@media (max-width: 1050px) {
		display: none;
	}
`
