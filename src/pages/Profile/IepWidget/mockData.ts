import type { ProfileData } from './model'

export const exampleIpr: ProfileData = {
	id: 'u_1',
	fullName: 'Анна Козлова',
	photoUrl: '',
	position: 'Старший разработчик',
	department: 'Frontend',
	company: 'Sber',
	project: { name: 'DES', role: 'UI/UX Lead' },
	startDate: new Date(2020, 1, 1),
	status: 'online',
	skills: [
		{ name: 'TypeScript', level: 5, primary: true },
		{ name: 'JavaScript (ES2023+)', level: 5, primary: true },
		{ name: 'Responsive / Adaptive UI', level: 5 },
		{ name: 'Microfrontends', level: 4 },
		{ name: 'Jenkins', level: 4 },
		{ name: 'Kubernetes (k8s)', level: 3 },
	],
	interests: ['UI/UX', 'Путешествия', 'Фото'],
	languages: [
		{ code: 'RU', level: 'C2' },
		{ code: 'EN', level: 'B2' },
	],
	sourceMeta: { syncedAt: '2025-08-10', provider: 'TeamWidget' },
	profileUrl: '#',
	studens: [
		{
			id: '1',
			fullName: 'Маргарита Соколова',
			grade: 'Младший разработчик',
			iprUrl: '#',
			iprFile: '#',
		},
		{
			id: '2',
			fullName: 'Александра Титова',
			grade: 'Разработчик',
			iprUrl: '#',
			iprFile: '#',
		},
	],
}
