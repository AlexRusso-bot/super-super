import toast from 'react-hot-toast'
import UpdateRoundedIcon from '@mui/icons-material/UpdateRounded'
import { Button, Stack, Typography } from '@mui/material'

import type { Toast } from 'react-hot-toast'

const showUpdateToast = (worker: ServiceWorker) => {
	toast(
		(t: Toast) => (
			<Stack spacing={2}>
				<Typography fontWeight={700} variant="subtitle1">
					A new version of the app is available. Reload to update?
				</Typography>
				<Stack direction="row" spacing={1}>
					<Button
						startIcon={<UpdateRoundedIcon />}
						variant="contained"
						fullWidth
						onClick={() => {
							worker.postMessage({ type: 'SKIP_WAITING' })
							toast.dismiss(t.id)
							setTimeout(() => {
								globalThis.location.reload()
							}, 500)
						}}
					>
						Reload
					</Button>
					<Button variant="outlined" fullWidth onClick={() => toast.dismiss(t.id)}>
						Dismiss
					</Button>
				</Stack>
			</Stack>
		),
		{ duration: Infinity, style: { border: 'none' } },
	)
}

export const updatePrompt = (r: ServiceWorkerRegistration): void => {
	// Показать сразу, если уже есть waiting SW (например, после ручного обновления страницы)
	if (r.waiting) {
		showUpdateToast(r.waiting)
	}

	// Показывать при появлении нового SW
	r.addEventListener('updatefound', () => {
		const newWorker = r.installing
		if (newWorker) {
			newWorker.addEventListener('statechange', () => {
				if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
					showUpdateToast(newWorker)
				}
			})
		}
	})
}
