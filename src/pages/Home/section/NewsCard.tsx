import { alpha, Box, Chip, styled, Typography } from '@mui/material'

import { Card } from '@common'

interface Props {
	size: 'large' | 'medium' | 'small'
	title: string
	content: string
	type: string
	date: string
	img: string
}

export const NewsCard = ({ size, content, title, type, date, img }: Props) => (
	<NewsItemContainer size={size}>
		<Img img={img}>
			<Chip color="primary" label={type} variant="filled" />
			<Chip color="primary" label={date} variant="filled" />
		</Img>
		<Typography variant="text_md_semibold">{title}</Typography>
		<Box>
			<Typography variant="text_sm_regular">{content}</Typography>
		</Box>
	</NewsItemContainer>
)

NewsCard.displayName = 'NewsCard'

const NewsItemContainer = styled(Card, {
	shouldForwardProp: prop => prop !== 'size',
})<{ size?: 'medium' | 'small' | 'large' }>`
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.05)};
	grid-column: span ${({ size }) => (size === 'large' ? 2 : size === 'medium' ? 1 : 1)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`

const Img = styled(Box)<{ img: string }>`
	background-image: url(${props => props.img});
	background-size: cover;
	background-position: center;
	width: 100%;
	height: 200px; // Set a fixed height for the image container
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	display: flex;
	justify-content: space-between;
	align-items: flex-end;
	padding: ${({ theme }) => theme.spacing(1)};
	box-sizing: border-box; // Ensures padding is included in the width and height
`
