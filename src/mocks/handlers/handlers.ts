import { http, HttpResponse } from 'msw'

// MOCK IMPORTS
import { mockAuth } from './mockAuth'
import { mockPosts } from './mockPosts'

const mockMainGet = http.get('/', () =>
	// Respond with a simple text message
	HttpResponse.text('Welcome to the homepage!'),
)

export const handlers = [
	mockMainGet,
	// MOCK EXPORTS
	...mockPosts,
	...mockAuth,
]
