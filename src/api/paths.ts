export const PATHS = {
	ROOT: '/',
	AUTH: {
		ROOT: '/auth',
		LOGIN: '/auth/login',
		LOGOUT: '/auth/logout',
	},
	POSTS: {
		ROOT: 'https://jsonplaceholder.typicode.com',
		BY_ID: 'https://jsonplaceholder.typicode.com/:postId',
	},
} as const
