import { memo } from 'react'
import DownloadDoneRoundedIcon from '@mui/icons-material/DownloadDoneRounded'
import ThumbUpRoundedIcon from '@mui/icons-material/ThumbUpRounded'
import { DialogActions, DialogContent } from '@mui/material'

import { DialogBtn, ResponsiveModal } from '@common'
import { closeModal, useAppDispatch } from '@store'

interface Props {
	isOpen: boolean
}

export const PwaSuccessInstalledModal = memo(({ isOpen }: Props) => {
	const dispatch = useAppDispatch()
	const handleClose = () => dispatch(closeModal())

	return (
		<ResponsiveModal
			actions={
				<DialogActions>
					<DialogBtn onClick={handleClose}>
						<ThumbUpRoundedIcon /> &nbsp; Got it
					</DialogBtn>
				</DialogActions>
			}
			icon={<DownloadDoneRoundedIcon />}
			open={isOpen}
			subTitle="The app is now running as a Pwa."
			title="App installed successfully!"
			onClose={handleClose}
		>
			<DialogContent>
				You can access it from your home screen, with offline support and features like shortcuts
				and badges.
			</DialogContent>
		</ResponsiveModal>
	)
})

PwaSuccessInstalledModal.displayName = 'PwaSuccessInstalledModal'
