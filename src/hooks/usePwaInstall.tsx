import { Trans } from '@lingui/react/macro'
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
					<Trans>To install the app on iOS Safari, click on</Trans>{' '}
					<IosShareIcon sx={{ verticalAlign: 'middle', mb: '4px' }} /> <Trans>and then</Trans>{' '}
					<span style={{ fontWeight: 'bold' }}>
						<Trans>Add to Home Screen</Trans>
					</span>
					.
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
