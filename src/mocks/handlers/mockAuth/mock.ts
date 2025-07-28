import { http, delay, HttpResponse } from 'msw'

const mockSecurityPostLogin = http.post(`/auth/login`, async () => {
	const body = {
		login: 'Ivanov',
		email: 'ivanov@mail.com',
		fullName: 'Ivanov Ivan',
	}
	await delay(1000)
	return HttpResponse.json(body, { status: 200 })
})

const mockSecurityPostLogout = http.post(`/auth/logout`, async () => {
	const body = {}
	await delay(1000)
	return HttpResponse.json(body, { status: 200 })
})

export const mockAuth = [mockSecurityPostLogin, mockSecurityPostLogout]
