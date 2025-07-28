import { memo } from 'react'
import Delete from '@mui/icons-material/Delete'
import { Typography } from '@mui/material'

import { ResponsiveModal, DialogBtn } from '@common'

interface ConfirmDeleteProps {
	open: boolean
	onClose: () => void
	selectedPost?: {
		id: number
		title: string
		body: string
		userId: number
	}
}

export const ConfirmDelete = memo(
	({ open, onClose: handleClose, selectedPost }: ConfirmDeleteProps) => (
		<ResponsiveModal
			actions={
				<>
					<DialogBtn onClick={handleClose}>Cancel</DialogBtn>
					<DialogBtn color="error" onClick={handleClose}>
						Confirm Delete
					</DialogBtn>
				</>
			}
			icon={<Delete />}
			open={open}
			subTitle="Are you sure you want to delete this post?"
			title="Delete Post"
			onClose={handleClose}
		>
			<Typography>{selectedPost?.id}</Typography>
			<Typography>{selectedPost?.title}</Typography>
			<Typography>{selectedPost?.body}</Typography>
			<Typography>{selectedPost?.userId}</Typography>
		</ResponsiveModal>
	),
)

ConfirmDelete.displayName = 'ConfirmDelete'
