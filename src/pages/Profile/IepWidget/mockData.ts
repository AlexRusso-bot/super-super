import type { ProfileData } from './model'

export const exampleProfile: ProfileData = {
	id: 'u_1',
	fullName: 'Анна Козлова',
	photoUrl: '',
	position: 'Старший разработчик',
	department: 'Frontend',
	company: 'Sber',
	project: { name: 'DES', role: 'UI/UX Lead' },
	startDate: new Date(2020, 1, 1),
	status: 'online',
	resumes: [
		{ id: 'r1', name: 'ВТБ_Козлова_Анна.pdf', url: '#', updatedAt: new Date(), isPrimary: true },
		{ id: 'r1', name: 'Сбер_Козлова_Анна.pdf', url: '#', updatedAt: new Date() },
		{ id: 'r2', name: 'CV_Kozlova_EN.pdf', url: '#', updatedAt: new Date() },
	],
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
}
