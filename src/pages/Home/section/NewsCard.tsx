import { Box, styled, Typography } from '@mui/material'

import { Card } from '@common'

interface Props {
	size: 'large' | 'medium' | 'small'
	title: string
	content: string
	date: string
}

export const NewsCard = ({ size, content, title, date }: Props) => (
		<NewsItemConteiner size={size}>
			<Typography variant={size === 'large' ? 'header_2xl_bold' : 'text_xl_semibold'}>
				{title}
			</Typography>
			<Box>
				<Typography variant={size === 'large' ? 'header_sm_regular' : 'text_sm_regular'}>
					{content}
				</Typography>
				<Typography textAlign="end" variant="text_xs_bold">
					{date}
				</Typography>
			</Box>
		</NewsItemConteiner>
	)

NewsCard.displayName = 'NewsCard'

const NewsItemConteiner = styled(Card, {
	shouldForwardProp: prop => prop !== 'size',
})<{ size?: 'medium' | 'small' | 'large' }>`
	background-color: rgba(32, 57, 89, 0.1);
	grid-row: span ${({ size }) => (size === 'large' ? 2 : size === 'medium' ? 2 : 1)};
	grid-column: span ${({ size }) => (size === 'large' ? 2 : size === 'medium' ? 1 : 1)};
	display: flex;
	flex-direction: column;
	justify-content: space-between;
`
