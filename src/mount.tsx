import { StrictMode } from 'react'
import { Provider } from 'react-redux'
import { i18n } from '@lingui/core'
import { I18nProvider } from '@lingui/react'
import ReactDOM from 'react-dom/client'

import { enableMocking } from '@mocks'
import { store } from '@store'
import { loadCatalog } from '@utils/i18n.ts'

import { App } from './App'

export async function mount(container: Element) {
	await enableMocking()
	await loadCatalog()

	ReactDOM.createRoot(container).render(
		<StrictMode>
			<Provider store={store}>
				<I18nProvider i18n={i18n}>
					<App />
				</I18nProvider>
			</Provider>
		</StrictMode>,
	)
}

export default mount
