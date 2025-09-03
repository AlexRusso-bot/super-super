import { memo } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProviderWrapper } from '@atomazing-org/design-system'
import './assets/rooms_background.png'

import { CustomToaster, PwaInitializer, GlobalModals } from '@buisness'
import { YupProvider, ErrorBoundary } from '@harness'
import { useResetUser } from '@hooks'
import { Router } from '@router'
import { useSilentSignin } from '@services'

export const App = memo(() => {
	useResetUser()
	useSilentSignin()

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
