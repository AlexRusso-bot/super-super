import { lazy, useCallback } from 'react'
import { Route, Routes } from 'react-router-dom'

import { AccessDenied } from './AccessDenied'
import { AuthRoute } from './AuthRoute'

import type { ReactElement } from 'react'

const HomePage = lazy(() => import('../pages/Home').then(({ Home }) => ({ default: Home })))

export const Router = () => {
	const withHarness = useCallback((Element: ReactElement) => <AuthRoute>{Element}</AuthRoute>, [])

	return (
		<Routes>
			<Route element={withHarness(<HomePage />)} path="/" />
			<Route element={<AccessDenied />} path="*" />
		</Routes>
	)
}
