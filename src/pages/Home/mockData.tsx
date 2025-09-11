import { styled } from '@mui/material'

import backgroundAlba from '@assets/alba_line.svg'
import clan from '@assets/clan.png'
import backgroundClan from '@assets/clan_line.svg'
import confluence from '@assets/confluence.svg'
import hurma from '@assets/hurma.png'
import backgroundHurma from '@assets/hurma_line.svg'
import jira from '@assets/jira.svg'
import outlook from '@assets/outlook.svg'
import pampa from '@assets/pampa.png'
import backgroundPampa from '@assets/pampa_line.svg'
import backgroundRooms from '@assets/rooms_line.svg'
import backgroundTimesheet from '@assets/timesheet_line.svg'

import type { ReactNode } from 'react'

interface LinkItem {
	id: string
	title: string
	desc: string
	link: string
	backgroundImage: ReactNode
}
interface LinkService {
	id: string
	title: string
	desc: string
	link: string
	icon: ReactNode
	backgroundImage: ReactNode
}

export const getMainLinks = (): LinkItem[] => [
	{
		id: 'link-1',
		title: 'Шаблоны в стиле bpm',
		desc: 'Шаблоны през, фоны talk, визитки и тд. Шаблон презентации. Дать ссылку на docs.',
		link: 'https://docs.bpm.lanit/f/513669',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-2',
		title: 'Brand Platform',
		desc: 'Полная платформа нашей brand презентации',
		link: '',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-3',
		title: 'Заявка в Support',
		desc: 'Завести заявку в IT поддержку',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
		link: 'https://jira.bpm.lanit/secure/CreateIssue.jspa?issuetype=Assignment&pid=10171',
	},
	{
		id: 'link-4',
		title: 'Happy Job',
		desc: 'Страница на Happy Job',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
		link: '',
	},
	{
		id: 'link-5',
		title: 'Орг. структура bpm',
		desc: '',
		link: 'https://clan.bpm.lanit/orgstructure',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-6',
		title: 'Смена пароля',
		desc: 'бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла бла',
		link: 'https://wiki.bpm.lanit/x/3Nj2Cw',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-7',
		title: 'Kevin',
		desc: '',
		link: 'https://t.me/bpm_kevin_bot',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-8',
		title: 'Заявление в командировку',
		desc: '',
		link: 'https://wiki.bpm.lanit/x/7a4fBg',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-9',
		title: 'Заявление в отпуск',
		desc: '',
		link: 'https://wiki.bpm.lanit/x/kYBv',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
	{
		id: 'link-10',
		title: 'КЭДО',
		desc: '1С кабинет для сотрудника',
		link: 'https://wiki.bpm.lanit/x/kYBv',
		backgroundImage: <Background alt="Pampa" src={backgroundAlba} />,
	},
]
export const getServicesLinks = (): LinkService[] => [
	{
		id: 'pampa',
		title: `Pampa`,
		desc: 'Тут заполняются таймшити! Это система управления проектами, обеспечивающая прозрачность проектов и команд.',
		link: 'https://pampa.bpm.lanit/',
		icon: <Icon alt="Pampa" src={pampa} />,
		backgroundImage: <Background alt="Pampa" src={backgroundPampa} />,
	},
	{
		id: 'clan',
		title: `Clan`,
		desc: 'Централизованный справочник весх сотрудников компании с контактной информацией.',
		link: 'https://clan.bpm.lanit/',
		icon: <Icon alt="Clan" src={clan} />,
		backgroundImage: <Background alt="Clan" src={backgroundClan} />,
	},
	{
		id: 'hurma',
		title: `Hurma`,
		desc: `Внутренний инструмент оценки, где сотрудники оставляют отзывы о коллегах, с которыми работали.`,
		link: 'https://hurma.bpm.lanit/',
		icon: <Icon alt="Hurma" src={hurma} />,
		backgroundImage: <Background alt="Hurma" src={backgroundHurma} />,
	},
	{
		id: 'jira',
		title: `Jira`,
		desc: 'Система управления задачами и проектами: постановка, отслеживание и контроль выполнения задач.',
		link: 'https://jira.bpm.lanit/',
		icon: <Icon alt="jira" src={jira} />,
		backgroundImage: <Background alt="Timesheet" src={backgroundTimesheet} />,
	},
	{
		id: 'outlook',
		title: `Веб-почта`,
		desc: 'Внутренняя почта компании',
		link: '',
		icon: <Icon alt="outlook" src={outlook} />,
		backgroundImage: <Background alt="Clan" src={backgroundAlba} />,
	},
	{
		id: 'wiki',
		title: `wiki`,
		desc: 'Внутренняя база знаний компании: инструкции, регламенты и полезные статьи для сотрудников.',
		link: 'https://wiki.bpm.lanit/',
		icon: <Icon alt="Confluence" src={confluence} />,
		backgroundImage: <Background alt="Alba" src={backgroundRooms} />,
	},
]

export const party = [
	{
		id: 'happyJob',
		title: 'Happy Job',
		desc: 'Сейчас проходдит Happy Job, убедись, что ты заполнил все опросы Сейчас проходдит Happy Job, убедись, что ты заполнил все опросыСейчас проходдит Happy Job, убедись, что ты заполнил все опросыСейчас проходдит Happy Job, убедись, что ты заполнил все опросыСейчас проходдит Happy Job, убедись, что ты заполнил все опросыСейчас проходдит Happy Job, убедись, что ты заполнил все опросыСейчас проходдит Happy Job',
		date: '10 сентября - 28 сентября',
		status: 'Идёт',
	},
	{
		id: 'link-2',
		title: 'Brand Platform',
		desc: 'Полная платформа нашей brand презентации',
		date: '28 сентября',
		status: 'Планируется',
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
	shouldForwardProp: prop => prop !== 'size',
})<{ size?: 'small' | 'medium' | 'large' }>`
	object-fit: contain;
	width: ${({ size }) => (size === 'large' ? `80px` : size === 'small' ? '30px' : '40px')};
	height: ${({ size }) => (size === 'large' ? `80px` : size === 'medium' ? '30px' : '40px')};
`
