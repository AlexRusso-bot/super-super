import styled from '@emotion/styled'

import alba from '@assets/alba.png'
import backgroundAlba from '@assets/alba_line.svg'
import clan from '@assets/clan.png'
import backgroundClan from '@assets/clan_line.svg'
import confluence from '@assets/confluence.svg'
import hurma from '@assets/hurma.png'
import backgroundHurma from '@assets/hurma_line.svg'
import pampa from '@assets/pampa.png'
import backgroundPampa from '@assets/pampa_line.svg'
import rooms from '@assets/rooms.png'
import backgroundRooms from '@assets/rooms_line.svg'
import timesheet from '@assets/timesheet.png'
import backgroundTimesheet from '@assets/timesheet_line.svg'

import type { LinksGrouped } from '../model'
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
		icon: <Icon alt="Pampa" size={isMobile ? 'medium' : 'large'} src={pampa} />,
		backgroundImage: <Background alt="Pampa" src={backgroundPampa} />,
		isLarge: !isMobile,
		status: 'В работе',
	},
	{
		id: 'clan',
		title: `Clan`,
		desc: `Централизованный справочник весх сотрудников компании с контактной информацией.`,
		icon: <Icon alt="Clan" size={isMobile ? 'medium' : 'large'} src={clan} />,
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

export const getLinksGrouped = (): LinksGrouped => ({
	security: {
		categoryTitle: 'Пароли и безопасность',
		links: [
			{
				id: 'password-change',
				title: 'Смена доменного пароля',
				desc: 'Инструкция по смене корпоративного пароля для входа в домен и рабочие сервисы.',
				icon: <Icon alt="Password" size="small" src={confluence} />,
				backgroundImage: <Background alt="Password" src={backgroundClan} />,
			},
			{
				id: 'root-certificate',
				title: 'Корневой сертификат Lanit BPM',
				desc: 'Инструкция по установке и использованию корневого сертификата.',
				icon: <Icon alt="Certificate" size="small" src={confluence} />,
				backgroundImage: <Background alt="Certificate" src={backgroundClan} />,
			},
		],
	},

	processes: {
		categoryTitle: 'Процессы и процедуры',
		links: [
			{
				id: 'business-trips',
				title: 'Процесс командировок',
				desc: 'Правила оформления, согласования и отчетности по командировкам.',
				icon: <Icon alt="Trips" size="small" src={confluence} />,
				backgroundImage: <Background alt="Trips" src={backgroundClan} />,
			},
			{
				id: 'vacations',
				title: 'Процесс отпусков',
				desc: 'Процедура планирования и оформления отпусков для сотрудников.',
				icon: <Icon alt="Vacation" size="small" src={confluence} />,
				backgroundImage: <Background alt="Vacation" src={backgroundClan} />,
			},
			{
				id: 'internship',
				title: 'Процесс учебной практики',
				desc: 'Порядок прохождения студентами учебной практики в компании.',
				icon: <Icon alt="Internship" size="small" src={confluence} />,
				backgroundImage: <Background alt="Internship" src={backgroundClan} />,
			},
			{
				id: 'mentoring',
				title: 'Наставничество',
				desc: 'Основные задачи и правила участия в программе наставничества.',
				icon: <Icon alt="Mentoring" size="small" src={confluence} />,
				backgroundImage: <Background alt="Mentoring" src={backgroundClan} />,
			},
			{
				id: 'salary',
				title: 'Расчет заработной платы',
				desc: 'Порядок расчета и начисления заработной платы сотрудникам.',
				icon: <Icon alt="Salary" size="small" src={confluence} />,
				backgroundImage: <Background alt="Salary" src={backgroundClan} />,
			},
		],
	},

	workTools: {
		categoryTitle: 'Рабочее пространство',
		links: [
			{
				id: 'laptop-standards',
				title: 'Стандарты ноутбуков компании',
				desc: 'Список моделей и требований к корпоративным ноутбукам.',
				icon: <Icon alt="Laptop" size="small" src={confluence} />,
				backgroundImage: <Background alt="Laptop" src={backgroundClan} />,
			},
			{
				id: 'workspace-setup',
				title: 'Настройка рабочего места',
				desc: 'Пошаговая инструкция по настройке рабочего компьютера и ПО.',
				icon: <Icon alt="Workspace" size="small" src={confluence} />,
				backgroundImage: <Background alt="Workspace" src={backgroundClan} />,
			},
			{
				id: 'automation-request',
				title: 'Заявка на автоматизацию',
				desc: 'Руководство по созданию заявок на автоматизацию процессов.',
				icon: <Icon alt="Automation" size="small" src={confluence} />,
				backgroundImage: <Background alt="Automation" src={backgroundClan} />,
			},
		],
	},

	documentsAndTemplates: {
		categoryTitle: 'Документы и шаблоны',
		links: [
			{
				id: 'brand-book',
				title: 'Brand-book BPM',
				desc: 'Фирменный стиль, правила использования логотипа и брендовые материалы.',
				icon: <Icon alt="Brandbook" size="small" src={confluence} />,
				backgroundImage: <Background alt="Brandbook" src={backgroundClan} />,
			},
			{
				id: 'resume-template',
				title: 'Шаблон резюме',
				desc: 'Готовый шаблон для составления профессионального резюме.',
				icon: <Icon alt="Resume" size="small" src={confluence} />,
				backgroundImage: <Background alt="Resume" src={backgroundClan} />,
			},
			{
				id: 'kedo',
				title: 'КЭДО',
				desc: 'Кадровый электронный документооборот: порядок работы и основные инструкции.',
				icon: <Icon alt="KEDO" size="small" src={confluence} />,
				backgroundImage: <Background alt="KEDO" src={backgroundClan} />,
			},
		],
	},
})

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
