import { useNavigate } from 'react-router'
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
		showToast(`You have been successfully logged out`)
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
			subTitle="Are you sure you want to logout?"
			title="Logout Confirmation"
			onClose={handleClose}
		>
			<DialogContent>Are you sure you want to logout?</DialogContent>
		</ResponsiveModal>
	)
}
