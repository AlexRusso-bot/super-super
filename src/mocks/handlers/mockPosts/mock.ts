import { http, delay, HttpResponse } from 'msw'

import { mockData } from './mockData'

const mockPostsPost = http.post(`https://jsonplaceholder.typicode.com/posts`, async () => {
	const body = {}
	await delay(200)
	return HttpResponse.json(body, { status: 200 })
})

const mockPostsGet = http.get(`https://jsonplaceholder.typicode.com/posts`, async () => {
	await delay(200)
	return HttpResponse.json(mockData, { status: 200 })
})

export const mockPosts = [mockPostsPost, mockPostsGet]
