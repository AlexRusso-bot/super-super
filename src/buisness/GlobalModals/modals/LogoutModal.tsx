import { useNavigate } from 'react-router'
import { t } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import LogoutRounded from '@mui/icons-material/LogoutRounded'
import { DialogActions, DialogContent } from '@mui/material'

import { DialogBtn, ResponsiveModal } from '@common'
import { useAppDispatch, resetUser } from '@store'
import { showToast } from '@utils'

interface LogoutDialogProps {
	open: boolean
	onClose: () => void
}

export const LogoutModal = ({ open, onClose: handleClose }: LogoutDialogProps) => {
	const dispatch = useAppDispatch()
	const navigate = useNavigate()

	const handleLogout = () => {
		dispatch(resetUser())
		handleClose()
		showToast(t`You have been successfully logged out`)
		navigate('/')
	}

	return (
		<ResponsiveModal
			actions={
				<DialogActions>
					<DialogBtn onClick={handleClose}>Cancel</DialogBtn>
					<DialogBtn color="error" variant="contained" onClick={handleLogout}>
						<LogoutRounded /> Logout
					</DialogBtn>
				</DialogActions>
			}
			icon={<LogoutRounded />}
			open={open}
			subTitle={t`Are you sure you want to logout?`}
			title={t`Logout Confirmation`}
			onClose={handleClose}
		>
			<DialogContent>
				<Trans>Are you sure you want to logout?</Trans>
			</DialogContent>
		</ResponsiveModal>
	)
}
