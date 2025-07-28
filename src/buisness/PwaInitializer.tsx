import { useEffect } from 'react'

import {
	useAppDispatch,
	enablePWA,
	setInstalled,
	useAppSelector,
	setDeferredPrompt,
	showIosInstallPrompt,
	showDefaultInstallPrompt,
} from '@store'

import type { BeforeInstallPromptEvent } from '@models'

interface IOSNavigator extends Navigator {
	standalone?: boolean
}

export const PwaInitializer = () => {
	const dispatch = useAppDispatch()
	const { supportsPWA, isAppInstalled } = useAppSelector(state => state.pwa)
	const isIos = typeof navigator !== 'undefined' && (navigator as IOSNavigator).standalone
	const isDisplayModeStandalone = matchMedia('(display-mode: standalone)').matches

	globalThis.addEventListener('beforeinstallprompt', e => {
		dispatch(setDeferredPrompt(e as BeforeInstallPromptEvent))
		dispatch(enablePWA())
	})

	useEffect(() => {
		if (isIos && !isDisplayModeStandalone) {
			dispatch(showIosInstallPrompt(true))
		} else {
			dispatch(showIosInstallPrompt(false))
		}

		if (supportsPWA && !isAppInstalled) {
			dispatch(showDefaultInstallPrompt(true))
		} else {
			dispatch(showDefaultInstallPrompt(false))
		}
	}, [dispatch, isAppInstalled, isIos, isDisplayModeStandalone, supportsPWA])

	useEffect(() => {
		const checkStandalone = (): boolean => isIos || isDisplayModeStandalone

		dispatch(setInstalled(checkStandalone()))

		const mediaQuery = matchMedia('(display-mode: standalone)')
		const handleDisplayModeChange = (e: MediaQueryListEvent) => {
			dispatch(setInstalled(e.matches))
		}
		mediaQuery.addEventListener('change', handleDisplayModeChange)

		return () => {
			mediaQuery.removeEventListener('change', handleDisplayModeChange)
		}
	}, [dispatch, isDisplayModeStandalone, isIos, supportsPWA])

	return null
}
