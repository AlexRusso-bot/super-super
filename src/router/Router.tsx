import { lazy, useCallback } from 'react'
import { Route, Routes } from 'react-router-dom'

import { AccessDenied } from './AccessDenied'
import { AuthRoute } from './AuthRoute'

import type { ReactElement } from 'react'

const HomePage = lazy(() => import('../pages/Home').then(({ Home }) => ({ default: Home })))
const GratitudePage = lazy(() =>
	import('../pages/Gratitude').then(({ Gratitude }) => ({ default: Gratitude })),
)
const ProfilePage = lazy(() =>
	import('../pages/Profile').then(({ Profile }) => ({ default: Profile })),
)
const WorkzonePage = lazy(() =>
	import('../pages/Workzone').then(({ Workzone }) => ({ default: Workzone })),
)

export const Router = () => {
	const withHarness = useCallback((Element: ReactElement) => <AuthRoute>{Element}</AuthRoute>, [])

	return (
		<Routes>
			<Route element={withHarness(<HomePage />)} path="/" />
			<Route element={withHarness(<GratitudePage />)} path="/gratitude" />
			<Route element={withHarness(<ProfilePage />)} path="/profile" />
			<Route element={withHarness(<WorkzonePage />)} path="/workzone" />
			<Route element={<AccessDenied />} path="*" />
		</Routes>
	)
}
