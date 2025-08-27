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
		birthday: new Date(2025, 7,26),
		grade: 'Manager',
	},
	{
		id: '3',
		fullName: 'Дмитрий Фёдоров',
		role: 'Tech Lead',
		birthday: new Date(2025, 7, 27),
		grade: 'Architect',
	},
	{
		id: '4',
		fullName: 'Станислав Козлов',
		role: 'Team Lead',
		birthday: new Date(2025, 7, 28),
		grade: 'Senior',
	},
	{
		id: '5',
		fullName: 'Виктор Павлов',
		role: 'Backend',
		birthday: new Date(2025, 11, 23),
		grade: 'Senior',
	},
	{
		id: '6',
		fullName: 'Андрей Морозов',
		role: 'Backend',
		birthday: new Date(2025, 11, 24),
		grade: 'Middle',
	},
	{
		id: '7',
		fullName: 'Антон Забегаев',
		role: 'Backend',
		birthday: new Date(2025, 12, 25),
		grade: 'Senior',
	}
]
