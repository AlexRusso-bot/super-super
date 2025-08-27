import type { ProfileData } from '../model'

export const statusColor = (status?: ProfileData['status']) => {
	switch (status) {
		case 'online': {
			return 'success.main'
		}
		case 'busy': {
			return 'warning.main'
		}
		case 'ooo': {
			return 'info.main'
		}
		default: {
			return 'text.disabled'
		}
	}
}
