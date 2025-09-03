import { StrictMode } from 'react'
import { AuthProvider } from 'react-oidc-context'
import { Provider } from 'react-redux'
import { registerRemotes } from '@module-federation/enhanced/runtime'
import ReactDOM from 'react-dom/client'

import { enableMocking } from '@mocks'
import { createOidcConfig } from '@services'
import { store } from '@store'
import { bridgeActiveModuleToSW, registerMfSW, swHandshake } from '@sw'

import { App } from './App'

export async function mount(container: Element) {
	await registerMfSW();
	swHandshake();
	bridgeActiveModuleToSW();
	await registerRemotes([
		{ name: 'alba', entry: 'https://alba-template.apps.k8s.bpm.lanit/remoteEntry.js', type: 'module' },
		{ name: 'rooms', entry: 'https://rooms-qa.apps.k8s.bpm.lanit/remoteEntry.js', type: 'module' },
		{ name: 'hurma', entry: 'https://hurma-demo.bpm.lanit/remoteEntry.js', type: 'module' },
	])
	await enableMocking()


	ReactDOM.createRoot(container).render(
		<StrictMode>
			<AuthProvider {...createOidcConfig()}>
				<Provider store={store}>
					<App />
				</Provider>
			</AuthProvider>
		</StrictMode>,
	)
}

export default mount
