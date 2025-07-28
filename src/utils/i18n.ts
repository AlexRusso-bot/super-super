import { i18n } from '@lingui/core'
import { fromNavigator, fromStorage, fromUrl, multipleDetect } from '@lingui/detect-locale'

const DEFAULT_LANG = 'ru'
const SUPPORTED_LANGUAGES = ['en', 'ru', 'ar'] as const
type AppLocale = (typeof SUPPORTED_LANGUAGES)[number]

/**
 * Normalize full locale (e.g. "en-GB") to supported base locale (e.g. "en").
 */
function normalizeLocale(raw: string): AppLocale {
	const base = raw.split('-')[0]
	return SUPPORTED_LANGUAGES.includes(base as AppLocale) ? (base as AppLocale) : DEFAULT_LANG
}

/**
 * Detect the user's preferred locale using multiple strategies.
 */
function detectLocale(): AppLocale {
	const detected = multipleDetect(
		fromUrl('lang'),
		fromStorage('lang'),
		fromNavigator(),
		DEFAULT_LANG,
	)
	return normalizeLocale(detected[0])
}

/**
 * Load and activate the locale, fallback to DEFAULT_LANG if it fails.
 */
export async function loadCatalog(forcedLocale?: AppLocale) {
	const locale = forcedLocale ?? detectLocale()

	try {
		const { messages } = await import(`../locales/${locale}.ts`)
		i18n.loadAndActivate({ locale, messages })
		localStorage.setItem('lang', locale)
		document.dir = locale === 'ar' ? 'rtl' : 'ltr'
	} catch {
		const { messages } = await import(`../locales/${DEFAULT_LANG}.ts`)
		i18n.loadAndActivate({ locale: DEFAULT_LANG, messages })
		document.dir = 'ltr'
	}
}
