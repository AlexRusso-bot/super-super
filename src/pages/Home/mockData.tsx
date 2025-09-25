import { Box, styled } from '@mui/material'

import kedo from '@assets/1s.svg'
import clan from '@assets/clan.png'
import confluence from '@assets/confluence.svg'
import hurma from '@assets/hurma.png'
import jira from '@assets/jira.svg'
import ktalk from '@assets/ktalk.png'
import outlook from '@assets/outlook.svg'
import pampa from '@assets/pampa.png'
import { Background_1, Background_2, Background_3 } from '@common'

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
		desc: 'Шаблоны през, фоны talk, визитки и тд.',
		link: 'https://docs.bpm.lanit/f/513669',
		backgroundImage: <NewBackground><Background_1/></NewBackground>,
	},
	{
		id: 'link-2',
		title: 'Brand Platform',
		desc: 'Полная платформа нашей brand презентации',
		link: '',
		backgroundImage: <NewBackground><Background_2/></NewBackground>,
	},
	{
		id: 'link-3',
		title: 'Заявка в Support',
		desc: 'Завести заявку в IT поддержку',
		backgroundImage: <NewBackground><Background_3/></NewBackground>,
		link: 'https://jira.bpm.lanit/secure/CreateIssue.jspa?issuetype=Assignment&pid=10171',
	},
	{
		id: 'link-4',
		title: 'Happy Job',
		desc: 'Страница на Happy Job',
		backgroundImage: <NewBackground><Background_1/></NewBackground>,
		link: '',
	},
	{
		id: 'link-5',
		title: 'Орг. структура bpm',
		desc: '',
		link: 'https://clan.bpm.lanit/orgstructure',
		backgroundImage: <NewBackground><Background_2/></NewBackground>,
	},
	{
		id: 'link-6',
		title: 'Смена пароля',
		desc: 'бла бла бла бла бла бла бла бла бла',
		link: 'https://wiki.bpm.lanit/x/3Nj2Cw',
		backgroundImage: <NewBackground><Background_3/></NewBackground>,
	},
	{
		id: 'link-7',
		title: 'Kevin',
		desc: '',
		link: 'https://t.me/bpm_kevin_bot',
		backgroundImage: <NewBackground><Background_1/></NewBackground>,
	},
	{
		id: 'link-8',
		title: 'Заявление в командировку',
		desc: '',
		link: 'https://wiki.bpm.lanit/x/7a4fBg',
		backgroundImage: <NewBackground><Background_2/></NewBackground>,
	},
	{
		id: 'link-9',
		title: 'Заявление в отпуск',
		desc: '',
		link: 'https://wiki.bpm.lanit/x/kYBv',
		backgroundImage: <NewBackground><Background_3/></NewBackground>,
	},
	{
		id: 'link-10',
		title: 'КЭДО',
		desc: '1С кабинет для сотрудника',
		link: 'https://wiki.bpm.lanit/x/kYBv',
		backgroundImage: <NewBackground><Background_1/></NewBackground>,
	},
]
export const getServicesLinks = (): LinkService[] => [
	{
		id: 'pampa',
		title: `Pampa`,
		desc: 'Тут заполняются таймшити! Это система управления проектами, обеспечивающая прозрачность проектов и команд.',
		link: 'https://pampa.bpm.lanit/',
		icon: <Icon alt="Pampa" src={pampa} />,
		backgroundImage: null,
	},
	{
		id: 'clan',
		title: `Clan`,
		desc: 'Централизованный справочник весх сотрудников компании с контактной информацией.',
		link: 'https://clan.bpm.lanit/',
		icon: <Icon alt="Clan" src={clan} />,
		backgroundImage: null,
	},
	{
		id: 'hurma',
		title: `Hurma`,
		desc: `Внутренний инструмент оценки, где сотрудники оставляют отзывы о коллегах, с которыми работали.`,
		link: 'https://hurma.bpm.lanit/',
		icon: <Icon alt="Hurma" src={hurma} />,
		backgroundImage: null,	},
	{
		id: 'jira',
		title: `Jira`,
		desc: 'Система управления задачами и проектами: постановка, отслеживание и контроль выполнения задач.',
		link: 'https://jira.bpm.lanit/',
		icon: <Icon alt="jira" src={jira} />,
		backgroundImage: null,	},
	{
		id: 'outlook',
		title: `Веб-почта`,
		desc: 'Внутренняя почта компании',
		link: '',
		icon: <Icon alt="outlook" src={outlook} />,
		backgroundImage: null,	},
	{
		id: 'wiki',
		title: `wiki`,
		desc: 'Внутренняя база знаний компании: инструкции, регламенты и полезные статьи для сотрудников.',
		link: 'https://wiki.bpm.lanit/',
		icon: <Icon alt="Confluence" src={confluence} />,
		backgroundImage: null,	},
	{
		id: '1s',
		title: `1s`,
		desc: 'Внутренняя база знаний компании: инструкции, регламенты и полезные статьи для сотрудников.',
		link: 'https://wiki.bpm.lanit/',
		icon: <Icon alt="Confluence" src={kedo} />,
		backgroundImage: null,	},
	{
		id: 'ktalk',
		title: `ktalk`,
		desc: 'Внутренняя база знаний компании: инструкции, регламенты и полезные статьи для сотрудников.',
		link: 'https://wiki.bpm.lanit/',
		icon: <Icon alt="Confluence" src={ktalk} />,
		backgroundImage: null,	},
]

export const party = [
	{
		id: 'happyJob',
		title: 'Happy Job',
		desc: 'Сейчас проходдит Happy Job,  роходдит Happy Job, ул все опросыСейчас проходдит Happy Job',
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
	{
		id: 'link-3',
		title: 'Brand Platform',
		desc: 'Полная платформа нашей brand презентации',
		date: '28 сентября',
		status: 'Планируется',
	},
]

const NewBackground = styled(Box)`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	z-index: 0;
	border-radius: 24px;
	overflow: hidden;
	background-color: rgb(0,0,0,0.25);
	box-sizing: border-box;
`

const Icon = styled('img', {
	shouldForwardProp: prop => prop !== 'size',
})<{ size?: 'small' | 'medium' | 'large' }>`
	object-fit: contain;
	width: ${({ size }) => (size === 'large' ? `80px` : size === 'small' ? '30px' : '40px')};
	height: ${({ size }) => (size === 'large' ? `80px` : size === 'medium' ? '30px' : '40px')};
`
