import IosShareIcon from '@mui/icons-material/IosShareRounded'

import { setInstalled, useAppDispatch, clearDeferredPrompt, useAppSelector } from '@store'
import { showToast } from '@utils'

import type { RootState } from '@store'

export const usePwaInstall = () => {
	const { deferredPrompt, showIosInstallPrompt } = useAppSelector((state: RootState) => state.pwa)
	const dispatch = useAppDispatch()

	const handleInstall = async () => {
		if (showIosInstallPrompt) {
			showToast(
				<div style={{ display: 'inline-block' }}>
					To install the app on iOS Safari, click on{' '}
					<IosShareIcon sx={{ verticalAlign: 'middle', mb: '4px' }} /> and then{' '}
					<span style={{ fontWeight: 'bold' }}>Add to Home Screen</span>.
				</div>,
				{ type: 'blank', duration: 8000 },
			)
		}
		if (!deferredPrompt) return
		await deferredPrompt.prompt()

		const { outcome } = await deferredPrompt.userChoice
		if (outcome === 'accepted') {
			dispatch(setInstalled(true))
		}

		dispatch(clearDeferredPrompt())
	}

	return { handleInstall }
}
