import styled from '@emotion/styled'

import backgroundClan from '@assets/clan_line.svg'
import backgroundHurma from '@assets/hurma_line.svg'
import backgroundPampa from '@assets/pampa_line.svg'

import type { MyActivity } from './model'

const Background = styled('img')`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	z-index: 0;
	border-radius: ${({ theme }) => theme.shape.borderRadius}px;
`

export const myActivities: MyActivity[] = [
	{
		id: '1',
		title: 'Марк Синакаев (ОС)',
		type: 'обратная связь',
		service: { type: 'hurma', href: '' },
		backgroundImage: <Background alt="Rooms" src={backgroundHurma} />,
		created: '15.08.2025',
		deadline: true
	},
	{
		id: '2',
		title: 'Ермаков Егор (ОС)',
		type: 'обратная связь',
		service: { type: 'hurma', href: '' },
		backgroundImage: <Background alt="Rooms" src={backgroundHurma} />,
		created: '29.08.2025',
		deadline: false
	},
	{
		id: '3',
		title: 'Никита Рац (ОС)',
		type: 'обратная связь',
		service: { type: 'hurma', href: '' },
		backgroundImage: <Background alt="Rooms" src={backgroundHurma} />,
		created: '29.08.2025',
		deadline: false
	},
	{
		id: '4',
		title: 'Как тебе BPM Portal?',
		type: 'опрос',
		service: { type: 'googleForms', href: '' },
		backgroundImage: <Background alt="Rooms" src={backgroundClan} />,
		created: '29.08.2025',
		deadline: false
	},
	{
		id: '5',
		title: 'Таймшит 20.08-27.08',
		type: 'таймшит',
		service: { type: 'pampa', href: '' },
		backgroundImage: <Background alt="Rooms" src={backgroundPampa} />,
		created: '29.08.2025',
		deadline: false
	},
	{
		id: '5',
		title: 'Таймшит 28.08-03.09',
		type: 'таймшит',
		service: { type: 'pampa', href: '' },
		backgroundImage: <Background alt="Rooms" src={backgroundPampa} />,
		created: '28.08.2025',
		deadline: false
	},
]


