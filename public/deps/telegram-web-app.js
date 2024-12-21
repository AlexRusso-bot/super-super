/* eslint-disable unicorn/filename-case -- okay for public scripts */
const loadTelegramWebAppScript = () => {
	const { resolve, promise, reject } = Promise.withResolvers()

	const script = document.createElement('script')
	script.src = 'https://telegram.org/js/telegram-web-app.js'
	script.async = true
	script.addEventListener('load', () => resolve(window.Telegram))
	script.addEventListener('error', () =>
		reject(new Error('Failed to load Telegram Web App script')),
	)
	document.head.append(script)

	return promise
}

export const Telegram = await loadTelegramWebAppScript()
