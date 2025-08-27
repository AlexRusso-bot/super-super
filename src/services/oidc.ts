import { useEffect, useState } from 'react'
import { hasAuthParams, useAuth } from 'react-oidc-context'
import { WebStorageStateStore } from 'oidc-client-ts'

const KEYCLOAK_AUTHORITY = "https://sso.bpm.lanit/auth/realms/testing"
const KEYCLOAK_CLIENT_ID = "super-app"

export const createOidcConfig = () => ({
	authority: `${KEYCLOAK_AUTHORITY}`,
	client_id: `${KEYCLOAK_CLIENT_ID}`,
	redirect_uri: globalThis.location.href,
	userStore: new WebStorageStateStore({ store: globalThis.localStorage }),
	onSigninCallback: () => {
		globalThis.history.replaceState({}, '', globalThis.location.pathname + globalThis.location.hash)
	},
})

export const useSilentSignin = () => {
	const { isAuthenticated, activeNavigator, isLoading, signinRedirect } = useAuth()
	const [hasTriedSignin, setHasTriedSignin] = useState(false)

	useEffect(() => {
		(async () => {
			console.group('Signing in...')
			console.log("hasAuthParams(): ", hasAuthParams())
			console.log("isAuthenticated: ", isAuthenticated)
			console.log("activeNavigator: ", activeNavigator)
			console.log("isLoading: ", isLoading)
			console.log("hasTriedSignin: ", hasTriedSignin)
			console.groupEnd()
			if (
				!hasAuthParams() &&
				!isAuthenticated &&
				!activeNavigator &&
				!isLoading &&
				!hasTriedSignin
			) {
				await signinRedirect({
					redirect_uri: globalThis.location.href,
				})
				setHasTriedSignin(true)
			}
		})()
	}, [activeNavigator, hasTriedSignin, isAuthenticated, isLoading, signinRedirect])
}
