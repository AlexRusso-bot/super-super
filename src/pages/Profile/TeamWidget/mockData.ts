import type { Member } from './model';

export const mockTeam: Member[] = [
	{ id: '1', fullName: 'Илья Волков', role: 'Владелец продукта (PO)', status: 'online', birthday: '2025-12-03' },
	{ id: '2', fullName: 'Анна Козлова', role: 'Скрам-мастер / Менеджер проекта', status: 'busy', birthday: '2025-04-21' },
	{ id: '3', fullName: 'Дмитрий Фёдоров', role: 'Техлид / Архитектор', status: 'online', birthday: '2025-11-08' },
	{ id: '4', fullName: 'Станислав Козлов', role: 'Frontend разработчик (Senior)', status: 'ooo' },
	{ id: '6', fullName: 'Виктор Павлов', role: 'Backend разработчик (Senior)', status: 'online' },
	{ id: '10', fullName: 'Андрей Морозов', role: 'Бизнес-аналитик', status: 'offline' },
]