import { alpha, Box, IconButton, styled, Tooltip, Typography } from '@mui/material'

import goodSmile from '@assets/smile/good-smile.svg'
import happySmile from '@assets/smile/happy-smile.svg'
import normalSmile from '@assets/smile/normal-smile.svg'
import sadSmile from '@assets/smile/sad-smile.svg'
import wickedSmile from '@assets/smile/wicked-smile.svg'
import { WidgetContainer } from '@common'

export const DailyMoodWidget = () => {
	const smiles = [
		{
			id: 'happySmile',
			placeholder: 'Отлично',
			icon: <Icon alt="happy-smile" src={happySmile} />,
		},
		{
			id: 'goodSmile',
			placeholder: 'Хорошо',
			icon: <Icon alt="good-smile" src={goodSmile} />,
		},
		{
			id: 'normalSmile',
			placeholder: 'Нормально',
			icon: <Icon alt="normal-smile" src={normalSmile} />,
		},
		{
			id: 'sadSmile',
			placeholder: 'Плохо',
			icon: <Icon alt="sad-smile" src={sadSmile} />,
		},
		{
			id: 'wickedSmile',
			placeholder: 'Нет сил',
			icon: <Icon alt="wicked-smile" src={wickedSmile} />,
		},
	]

	return (
		<WidgetContainer>
			<Typography color="text.secondary" variant="text_md_regular">
				Как ты себя чувствуешь сегодня?
			</Typography>
			<Container display="flex" gap={2}>
				{smiles.map(smile => (
					<Tooltip key={smile.id} title={smile.placeholder}>
						<IconButton>{smile.icon}</IconButton>
					</Tooltip>
				))}
			</Container>
		</WidgetContainer>
	)
}

DailyMoodWidget.displayName = 'DailyMoodWidget'

const Icon = styled('img')`
	object-fit: contain;
	width: 50px;
	height: 50px;
`
const Container = styled(Box)`
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.1)};
	border-radius: ${({ theme }) => theme.spacing(2)};
	padding: ${({ theme }) => theme.spacing(0.5)};
`
