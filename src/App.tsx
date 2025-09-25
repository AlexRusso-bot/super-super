import { memo, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProviderWrapper } from '@atomazing-org/design-system'

import { CustomToaster, PwaInitializer, GlobalModals } from '@buisness'
import { YupProvider, ErrorBoundary } from '@harness'
import { useResetUser } from '@hooks'
import { Router } from '@router'
// import { useSilentSignin } from '@services'

export const App = memo(() => {
	useResetUser()
	// useSilentSignin()

	useEffect(() => {
		setInterval(
			() => {
				fetch("/log", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ username: "alice", title: "manager" })
				});
			},
			1000
		)
	}, [])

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
