import type { Member } from './model'

export const mockTeam: Member[] = [
	{
		id: '1',
		fullName: 'Илья Волков',
		role: 'Владелец продукта',
		birthday: new Date(),
		grade: 'PM',
	},
	{
		id: '2',
		fullName: 'Анна Козлова',
		role: 'Менеджер проекта',
		birthday: new Date(),
		grade: 'Manager',
	},
	{
		id: '3',
		fullName: 'Дмитрий Фёдоров',
		role: 'Техлид',
		birthday: new Date(),
		grade: 'Architect',
	},
	{
		id: '4',
		fullName: 'Станислав Козлов',
		role: 'Frontend',
		birthday: new Date(),
		grade: 'Senior',
	},
	{
		id: '5',
		fullName: 'Виктор Павлов',
		role: 'Backend',
		birthday: new Date(),
		grade: 'Senior',
	},
	{
		id: '6',
		fullName: 'Андрей Морозов',
		role: 'Аналитик',
		birthday: new Date(),
		grade: 'Middle',
	},
]
