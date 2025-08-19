import type { MyActivitie } from './model'

export const myActivities: MyActivitie[] = [
	{
		id: '1',
		title: 'Обратная связь по коллеге Ермаков Егор',
		type: 'Обратная связь',
		service: { type: 'hurma', href: '' },
		dedline: '05.05.2025',
	},
	{
		id: '2',
		title: 'Нравится ли вам SuperApp',
		type: 'Опрос',
		service: { type: 'googleForms', href: '' },
		dedline: '05.05.2025',
	},
	{
		id: '3',
		title: 'Заполнить таймшиты',
		type: 'Timesheet',
		service: { type: 'pampa', href: '' },
		dedline: '05.05.2025',
	},
]
