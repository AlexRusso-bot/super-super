// src/widgets/vacation/fixtures.ts
import { toISODate, addDays } from './utils/date'

import type {
	ISODate,
	PtoBalance,
	PtoRequest,
	Recommendation,
	MemberCompact,
} from './model/types'

/** Ближайшие даты от «сегодня» */
const today = toISODate(new Date())
const d = (offset: number): ISODate => addDays(today, offset)

/** Баланс отпуска (заглушка) */
export const balanceFixture: PtoBalance = {
	total: 28,
	used: 14,
	carryOver: 3,
	asOf: today,
}

/** Мои заявки (заглушка) */
export const requestsFixture: PtoRequest[] = [
	{
		id: 'req-001',
		type: 'paid',
		range: { from: d(10), to: d(14) },
		status: 'requested',
		createdAt: new Date().toISOString(),
		approvers: [
			{ id: 'a1', name: 'Иван Петров', role: 'Руководитель', status: 'pending' },
			{ id: 'a2', name: 'HR-отдел', role: 'HR', status: 'pending' },
		],
		comment: 'Семейная поездка',
		autoOoo: true,
	},
	{
		id: 'req-002',
		type: 'paid',
		range: { from: d(30), to: d(35) },
		status: 'approved',
		createdAt: new Date(Date.now() - 864e5 * 5).toISOString(),
		updatedAt: new Date(Date.now() - 864e5 * 2).toISOString(),
		approvers: [
			{ id: 'a1', name: 'Иван Петров', role: 'Руководитель', status: 'approved', at: new Date(Date.now() - 864e5 * 3).toISOString() },
			{ id: 'a2', name: 'HR-отдел', role: 'HR', status: 'approved', at: new Date(Date.now() - 864e5 * 2).toISOString() },
		],
		autoOoo: true,
	},
	{
		id: 'req-003',
		type: 'dayoff',
		range: { from: d(3), to: d(3) },
		status: 'rejected',
		createdAt: new Date(Date.now() - 864e5 * 10).toISOString(),
		updatedAt: new Date(Date.now() - 864e5 * 9).toISOString(),
		approvers: [
			{ id: 'a1', name: 'Иван Петров', role: 'Руководитель', status: 'rejected', at: new Date(Date.now() - 864e5 * 9).toISOString() },
		],
		comment: 'Личный вопрос',
	},
	{
		id: 'req-004',
		type: 'unpaid',
		range: { from: d(60), to: d(64) },
		status: 'draft',
		createdAt: new Date(Date.now() - 864e5 * 1).toISOString(),
		approvers: [],
	},
]

/** Рекомендации (заглушка) */
export const recommendationsFixture: Recommendation[] = [
	{ from: d(18), to: d(22), reason: 'long_weekend', score: 0.92 },
	{ from: d(37), to: d(42), reason: 'low_capacity', score: 0.81 },
	{ from: d(8), to: d(11), reason: 'no_overlap', score: 0.74 },
]

/** Праздники (заглушка) — просто выделим несколько близких дат */
export const holidaysFixture: ISODate[] = [d(5), d(12), d(19)]

/** Кандидаты на замещение (заглушка) */
export const replacementsFixture: MemberCompact[] = [
	{ id: 'm1', fullName: 'Мария Смирнова' },
	{ id: 'm2', fullName: 'Станислав Козлов' },
	{ id: 'm3', fullName: 'Ольга Соколова' },
	{ id: 'm4', fullName: 'Андрей Морозов' },
]

/** Пересечения команды (для TeamOverlaps) */
export const overlapsFixture = {
	range: { from: d(0), to: d(20) },
	overlaps: [
		{
			member: { id: 'm1', fullName: 'Мария Смирнова', photoUrl: undefined, role: 'Дизайнер' },
			periods: [
				{ range: { from: d(2), to: d(4) }, status: 'approved' },
				{ range: { from: d(12), to: d(15) }, status: 'requested' },
			],
		},
		{
			member: { id: 'm2', fullName: 'Станислав Козлов', role: 'Frontend' },
			periods: [{ range: { from: d(6), to: d(9) }, status: 'requested' }],
		},
		{
			member: { id: 'm3', fullName: 'Ольга Соколова', role: 'QA' },
			periods: [{ range: { from: d(1), to: d(1) }, status: 'rejected' }],
		},
		{
			member: { id: 'm4', fullName: 'Андрей Морозов', role: 'Аналитик' },
			periods: [{ range: { from: d(16), to: d(18) }, status: 'approved' }],
		},
	],
}
