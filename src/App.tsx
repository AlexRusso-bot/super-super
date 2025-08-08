import { memo } from 'react'
import toast from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'
import { i18n } from '@lingui/core'
import { Trans } from '@lingui/react/macro'
import { registerRemotes } from '@module-federation/enhanced/runtime'
import { CircularProgress } from '@mui/material'
import { registerSW } from 'virtual:pwa-register'
import { ThemeProviderWrapper } from '@atomazing-org/design-system'
import './assets/rooms_background.png'

import { CustomToaster, PwaInitializer, GlobalModals } from '@buisness'
import { YupProvider, ErrorBoundary } from '@harness'
import { useResetUser } from '@hooks'
import { Router } from '@router'
import { showToast, updatePrompt } from '@utils'

const tSafe = (message: string) => (i18n.locale ? <Trans>{message}</Trans> : message)

const offlinePreparationCount = Number.parseInt(
	// prevent toast from showing infinitely on older versions of the app
	localStorage.getItem('offlinePreparationCount') || '0',
	10,
)

if (
	offlinePreparationCount < 3 &&
	!localStorage.getItem('initialCachingComplete') &&
	process.env.NODE_ENV !== 'development'
) {
	showToast(tSafe('Preparing app for offline use...'), {
		duration: Infinity,
		type: 'blank',
		id: 'initial-offline-preparation',
		icon: <CircularProgress size={20} thickness={4} />,
	})

	localStorage.setItem('offlinePreparationCount', (offlinePreparationCount + 1).toString())
}

// Show a prompt to update the app when a new version is available
registerSW({
	onRegistered(r) {
		if (r) {
			updatePrompt(r)
		}
	},
	onOfflineReady() {
		toast.dismiss('initial-offline-preparation')
		if (!localStorage.getItem('initialCachingComplete')) {
			showToast(tSafe('App is ready to work offline.'), { type: 'success' })
			localStorage.setItem('initialCachingComplete', 'true')
		}
	},
})

registerRemotes([
	{
		name: 'alba',
		entry: 'https://alba-template.apps.k8s.bpm.lanit/remoteEntry.js',
		type: 'module',
	},
	{
		name: 'rooms',
		entry: 'https://rooms-qa.apps.k8s.bpm.lanit/remoteEntry.js',
		type: 'module',
	},
	{
		name: 'hurma',
		entry: 'https://hurma-demo.bpm.lanit/remoteEntry.js',
		type: 'module',
	},
])

export const App = memo(() => {
	useResetUser()

	return (
		<YupProvider>
			<ThemeProviderWrapper>
				<ErrorBoundary>
					<BrowserRouter>
						<CustomToaster />
						<PwaInitializer />
						<GlobalModals />
						<Router />
					</BrowserRouter>
				</ErrorBoundary>
			</ThemeProviderWrapper>
		</YupProvider>
	)
})

App.displayName = 'App'
