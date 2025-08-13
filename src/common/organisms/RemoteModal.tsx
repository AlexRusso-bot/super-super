import styled from '@emotion/styled'
import AddIcon from '@mui/icons-material/Add'
import { Dialog, DialogActions, Box, Fab } from '@mui/material'
import { useResponsiveDisplay } from '@atomazing-org/design-system'

import { BottomSheet } from '../molecules'

import type { ReactNode } from 'react'

interface ResponsiveModalProps {
	open: boolean
	onClose: () => void
	title?: string
	subTitle?: string
	icon?: ReactNode
	children: ReactNode
	actions?: ReactNode
	height?: number | string
	full?: boolean
}

export const RemoteModal = ({
	open,
	onClose: handleClose,
	children,
	actions,
	height = 'fit-content',
	full = false,
}: ResponsiveModalProps) => {
	const isMobile = useResponsiveDisplay()

	if (isMobile) {
		return (
			<BottomSheet height={height} open={open} onClose={handleClose}>
				<SheetContainer>
					<SheetContent>{children}</SheetContent>
					{actions && (
						<Fab aria-label="add" color="primary">
							<AddIcon />
						</Fab>
					)}
				</SheetContainer>
			</BottomSheet>
		)
	}

	return (
		<StyledDialog
			full={full}
			open={open}
			slotProps={{
				paper: {
					sx: {
						borderRadius: '0 !important',
						margin: 0,
						height: '100vh',
						maxHeight: '100vh',
						width: '100vw',
						maxWidth: '100vw',
						padding: '0 !important',
					},
				},
			}}
			onClose={handleClose}
		>
			{children}
			{actions && <DialogActions>{actions}</DialogActions>}
		</StyledDialog>
	)
}

const SheetContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	height: 100%;
`

const SheetContent = styled(Box)`
	flex: 1;
	overflow-y: auto;
`

const StyledDialog = styled(Dialog)<{ full: boolean }>`
	margin: 0;
	border-radius: 0 !important;
	display: flex;
	flex-direction: column;

`
