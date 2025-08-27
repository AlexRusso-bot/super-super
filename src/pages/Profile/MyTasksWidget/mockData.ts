import type { MyTask } from './model'

export const myTasks: MyTask[] = [
	{
		id: '1',
		title: 'Стать наставником',
		status: 'Открыта',
		links: [
			{ type: 'jira', href: '' },
			{ type: 'confluence', href: '' },
		],
		created: '05.05.2025',
		deadline: false,
	},
	{
		id: '2',
		title: 'Нанять 10 сотрудников',
		status: 'В работе',
		links: [
			{ type: 'jira', href: '' },
			{ type: 'confluence', href: '' },
		],
		created: '05.05.2025',
		progress: 10,
		deadline: false,
	},
	{
		id: '3',
		title: 'Стать наставником',
		status: 'Выполнена',
		links: [
			{ type: 'jira', href: '' },
			{ type: 'confluence', href: '' },
		],
		created: '05.05.2025',
		deadline: false,
	},
]
