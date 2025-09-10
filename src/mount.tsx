import { StrictMode } from 'react'
import { AuthProvider } from 'react-oidc-context'
import { Provider } from 'react-redux'
import ReactDOM from 'react-dom/client'

import { createOidcConfig } from '@services'
import { store } from '@store'

import { App } from './App'

export async function mount(container: Element) {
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
