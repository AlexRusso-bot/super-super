import { Box, IconButton as IconButtonMui, styled, Tooltip, Typography } from '@mui/material'

import goodSmile from '@assets/smile/good.png'
import happySmile from '@assets/smile/happy.png'
import normalSmile from '@assets/smile/normal.png'
import sadSmile from '@assets/smile/sad.png'
import wickedSmile from '@assets/smile/wicked.png'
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
			<Typography variant="text_lg_bold">Как ты себя чувствуешь сегодня?</Typography>
			<Box display="flex" gap={2}>
				{smiles.map(smile => (
					<Tooltip key={smile.id} title={smile.placeholder}>
						<IconButton>{smile.icon}</IconButton>
					</Tooltip>
				))}
			</Box>
		</WidgetContainer>
	)
}

DailyMoodWidget.displayName = 'DailyMoodWidget'

const IconButton = styled(IconButtonMui)`
	background-color: ${({ theme }) => theme.palette.secondary.main};
`
const Icon = styled('img')`
	object-fit: contain;
	width: 50px;
	height: 50px;
	@media (max-width: 768px) {
		width: 40px;
		height: 40px;
	}
`
