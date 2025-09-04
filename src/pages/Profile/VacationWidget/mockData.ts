import type { Colleague, PtoBalance } from './model'

export const balanceFixture: PtoBalance = {
	total: 28,
	used: 14,
	carryOver: 3,
	asOf: 'Актуально на 02 сентября 2025 г.',
}

export const recommendations = [
	{
		id: '1',
		daysCount: '5 дней',
		date: '04–09 октября 2025 г.',
		deadline: '15–19 сентября 2025 г.',
		progress: 98,
		status: 'Не пересекается с ключевыми встречами',
		title: 'Длинные выходные',
		iconType: 'longWeekend',
	},
	{
		id: '2',
		daysCount: '5 дней',
		date: '04–09 октября 2025 г.',
		deadline: '15–19 сентября 2025 г.',
		progress: 32,
		status: 'Не пересекается с ключевыми встречами',
		title: 'Низкая загрузка команды',
		iconType: 'lowCapacity',
	},
	{
		id: '3',
		daysCount: '5 дней',
		date: '04–09 октября 2025 г.',
		deadline: '15–19 сентября 2025 г.',
		progress: 98,
		status: 'Не пересекается с ключевыми встречами',
		title: 'Без пересечений',
		iconType: 'noOverlap',
	},
]

export const vacationOptions = [
	{ code: 'paid', value: 'Оплачиваемый отпуск' },
	{ code: 'unpaid', value: 'Отпуск без оплаты' },
	{ code: 'sick', value: 'Больничный' },
	{ code: 'dayoff', value: 'Отгул' },
]

export const substitutesOptions = [
	{ code: 'emp001', value: 'Иванов Иван' },
	{ code: 'emp002', value: 'Петров Пётр' },
	{ code: 'emp003', value: 'Сидорова Мария' },
	{ code: 'emp004', value: 'Кузнецова Анна' },
	{ code: 'emp005', value: 'Смирнов Алексей' },
]

export const vacationColleagues: Colleague[] = [
	{
		id: '1',
		fullName: 'Илья Волков',
		vacations: [
			{ startVacation: '08.09.2025', endVacation: '12.09.2025', status: 'approved' },
			{ startVacation: '20.12.2025', endVacation: '30.12.2025', status: 'planned' },
		],
	},
	{
		id: '2',
		fullName: 'Анна Козлова',
		vacations: [
			{ startVacation: '08.09.2025', endVacation: '12.09.2025', status: 'planned' },
			{ startVacation: '20.12.2025', endVacation: '30.12.2025', status: 'approved' },
		],
	},
	{
		id: '3',
		fullName: 'Дмитрий Фёдоров',
		vacations: [],
	},
]
