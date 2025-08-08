import styled from '@emotion/styled'

import alba from '@assets/alba.png'
import backgroundAlba from '@assets/alba_line.svg'
import clan from '@assets/clan.png'
import backgroundClan from '@assets/clan_line.svg'
import hurma from '@assets/hurma.png'
import backgroundHurma from '@assets/hurma_line.svg'
import pampa from '@assets/pampa.png'
import backgroundPampa from '@assets/pampa_line.svg'
import rooms from '@assets/rooms.png'
import backgroundRooms from '@assets/rooms_line.svg'
import timesheet from '@assets/timesheet.png'
import backgroundTimesheet from '@assets/timesheet_line.svg'

import type { Service } from '@models'

export const getServices = (isMobile: boolean): Service[] => [
	{
		id: 'rooms',
		title: `Rooms`,
		desc: `Система бронирования переговорных с расписанием в реальном времени для комнат 634 и 637.`,
		icon: <Icon alt="Rooms" src={rooms} />,
		backgroundImage: <Background alt="Rooms" src={backgroundRooms} />,
		status: 'Подключен',
	},
	{
		id: 'hurma',
		title: `Hurma`,
		desc: `Внутренний инструмент оценки, где сотрудники оставляют отзывы о коллегах, с которыми работали.`,
		icon: <Icon alt="Hurma" src={hurma} />,
		backgroundImage: <Background alt="Hurma" src={backgroundHurma} />,
		status: 'Тестируется',
	},
	{
		id: 'pampa',
		title: `Pampa`,
		desc: `Система управления проектами, обеспечивающая прозрачность проектов и команд.`,
		icon: <Icon alt="Pampa" isLarge={!isMobile} src={pampa} />,
		backgroundImage: <Background alt="Pampa" src={backgroundPampa} />,
		isLarge: !isMobile,
		status: 'В работе',
	},
	{
		id: 'clan',
		title: `Clan`,
		desc: `Централизованный справочник весх сотрудников компании с контактной информацией.`,
		icon: <Icon alt="Clan" isLarge={!isMobile} src={clan} />,
		backgroundImage: <Background alt="Clan" src={backgroundClan} />,
		isLarge: !isMobile,
		status: 'Тестируется',
	},
	{
		id: 'alba',
		title: `Docs`,
		desc: `Шаблон фронтенд-проекта с описанием архитектуры, технологий и CI/CD.`,
		icon: <Icon alt="Alba" src={alba} />,
		backgroundImage: <Background alt="Alba" src={backgroundAlba} />,
		status: 'Подключен',
	},
	{
		id: 'timesheet',
		title: `Timesheet`,
		desc: `Мобильное расширение системы Pampa для удобной и быстрой отправки табелей в пути.`,
		icon: <Icon alt="Timesheet" src={timesheet} />,
		backgroundImage: <Background alt="Timesheet" src={backgroundTimesheet} />,
		status: 'В работе',
	},
]

const Background = styled('img')`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	z-index: 0;
	border-radius: 24px;
`

const Icon = styled('img', {
	shouldForwardProp: prop => prop !== 'isLarge',
})<{ isLarge?: boolean }>`
	object-fit: contain;
	width: ${({ isLarge }) => (isLarge ? `80px` : '40px')};
	height: ${({ isLarge }) => (isLarge ? `80px` : '40px')};
`
