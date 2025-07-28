type OperatingSystem = 'Windows' | 'macOS' | 'Linux' | 'iOS' | 'Android' | 'Unknown'
type Browser = 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Unknown'

const getUserAgent = (): string => (typeof navigator === 'undefined' ? '' : navigator.userAgent)

const getOperatingSystem = (): OperatingSystem => {
	const ua = getUserAgent()
	if (/windows nt/i.test(ua)) return 'Windows'
	if (/iphone|ipad|ipod/i.test(ua)) return 'iOS'
	if (/mac/i.test(ua)) return 'macOS'
	if (/android/i.test(ua)) return 'Android'
	if (/linux/i.test(ua)) return 'Linux'
	return 'Unknown'
}

const getBrowser = (): Browser => {
	const ua = getUserAgent()
	if (/chrome/i.test(ua) && !/edge/i.test(ua)) return 'Chrome'
	if (/firefox/i.test(ua)) return 'Firefox'
	if (/safari/i.test(ua) && !/chrome/i.test(ua)) return 'Safari'
	if (/edg/i.test(ua)) return 'Edge'
	return 'Unknown'
}

const isAppleDevice = (): boolean => {
	const ua = getUserAgent()
	return /iphone|ipad|ipod|macintosh/i.test(ua)
}

interface NavigatorStandalone extends Navigator {
	standalone?: boolean
}

export const systemInfo = {
	os: getOperatingSystem(),
	browser: getBrowser(),
	isAppleDevice: isAppleDevice(),

	// evaluated at access time to handle auto launch without refresh like on windows
	get isPWA() {
		return (
			globalThis.matchMedia?.('(display-mode: standalone)')?.matches ||
			(navigator as NavigatorStandalone).standalone
		)
	},
}
