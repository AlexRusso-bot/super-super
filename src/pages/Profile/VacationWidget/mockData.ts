import { toISODate } from './utils/date'

import type { PtoBalance } from './model/types'

const today = toISODate(new Date())

export const balanceFixture: PtoBalance = {
	total: 28,
	used: 14,
	carryOver: 3,
	asOf: today,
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
