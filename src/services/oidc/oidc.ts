import { useEffect, useState } from 'react'
import { hasAuthParams, useAuth as useOidcAuth } from 'react-oidc-context'
import { WebStorageStateStore } from 'oidc-client-ts'

const KEYCLOAK_AUTHORITY = 'https://sso.bpm.lanit/auth/realms/lanitbpm'
// const KEYCLOAK_AUTHORITY = 'https://sso.bpm.lanit/auth/realms/testing'
const KEYCLOAK_CLIENT_ID = 'super-app'

export const createOidcConfig = () => ({
	authority: `${KEYCLOAK_AUTHORITY}`,
	client_id: `${KEYCLOAK_CLIENT_ID}`,
	redirect_uri: `${globalThis.location.href}/`,
	userStore: new WebStorageStateStore({ store: globalThis.localStorage }),
	onSigninCallback: () => {
		globalThis.history.replaceState({}, '', globalThis.location.pathname + globalThis.location.hash)
	},
})

export const useAuth = () => {
	const auth = useOidcAuth()

	return {
		...auth,
		user: auth?.user?.profile,
		idToken: auth?.user?.id_token,
	}
}

export const useSilentSignin = () => {
	const auth = useOidcAuth()
	const [hasTriedSignin, setHasTriedSignin] = useState(false)

	useEffect(() => {
		;(async () => {
			console.group('Signing in...')
			console.log('hasAuthParams():', hasAuthParams())
			console.log('auth:', auth)
			console.log('isAuthenticated:', auth.isAuthenticated)
			console.log('activeNavigator:', auth.activeNavigator)
			console.log('isLoading:', auth.isLoading)
			console.log('hasTriedSignin:', hasTriedSignin)
			console.groupEnd()
			if (
				!hasAuthParams() &&
				!auth.isAuthenticated &&
				!auth.activeNavigator &&
				!auth.isLoading &&
				!hasTriedSignin
			) {
				await auth.signinRedirect({
					redirect_uri: globalThis.location.href,
				})
				setHasTriedSignin(true)
			}
		})()
	}, [
		auth.activeNavigator,
		hasTriedSignin,
		auth.isAuthenticated,
		auth.isLoading,
		auth.signinRedirect,
		auth,
	])
}
