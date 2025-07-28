import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { Harness } from '@harness/Harness'
import { useAppSelector } from '@store'

import type { ReactNode } from 'react'

interface Props {
	children?: ReactNode
}

export const AuthRoute = ({ children }: Props) => {
	const user = useAppSelector(state => state.user)
	const navigate = useNavigate()

	const isAuthenticated = !!user?.login

	useEffect(() => {
		if (!isAuthenticated) {
			// navigate('/')
		}
	}, [isAuthenticated, navigate])

	return <Harness>{children}</Harness>
}
