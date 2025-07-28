import { setupWorker } from 'msw/browser'

import { handlers } from './handlers'

import type { SharedOptions } from 'msw'

export async function enableMocking() {
	if (import.meta.env.VITE_API === 'mock') {
		await worker.start({
			serviceWorker: {
				url: `${globalThis.location.origin}/mockServiceWorker.js`,
			},
			onUnhandledRequest,
		})
	}
}

const worker = setupWorker(...handlers)

const onUnhandledRequest: SharedOptions['onUnhandledRequest'] = (req, print) => {
	const excludedExtensions = [
		'.woff2',
		'.css',
		'.tsx',
		'.ts',
		'.js',
		'.png',
		'.otf',
		'.ttf',
		'.woff',
		'.webmanifest',
		'.svg',
	]

	const url = new URL(req.url)

	// Ignore requests for static assets
	const isExcludedExtension = excludedExtensions.some(ext => url.pathname.endsWith(ext))

	// Ignore known external services (e.g. Google Analytics)
	const ignoredHosts = [
		'www.google-analytics.com',
		'www.googletagmanager.com',
		'www.googletagmanager.com',
	]
	const isIgnoredHost = ignoredHosts.includes(url.hostname)

	if (isExcludedExtension || isIgnoredHost) {
		return
	}

	print.warning()
}
