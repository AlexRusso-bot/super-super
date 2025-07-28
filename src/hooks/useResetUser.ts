import { useEffect } from 'react'

import { setUser, useAppDispatch } from '@store'

export const useResetUser = () => {
	const dispatch = useAppDispatch()

	useEffect(() => {
		const storedUser = localStorage.getItem('user')
		if (storedUser) {
			try {
				const user = JSON.parse(storedUser)
				dispatch(setUser(user))
			} catch (error) {
				// eslint-disable-next-line no-console -- Rewrite
				console.error('Failed to parse user from localStorage', error)
			}
		}
	}, [dispatch])
}
