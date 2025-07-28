import styled from '@emotion/styled'
import { Dialog, DialogActions, Box } from '@mui/material'
import { useResponsiveDisplay } from '@atomazing-org/design-system'

import { BottomSheet, CustomDialogTitle } from '../molecules'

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
}

export const ResponsiveModal = ({
	open,
	onClose: handleClose,
	title,
	subTitle,
	icon,
	children,
	actions,
	height = 'fit-content',
}: ResponsiveModalProps) => {
	const isMobile = useResponsiveDisplay()

	if (isMobile) {
		return (
			<BottomSheet height={height} open={open} onClose={handleClose}>
				<SheetContainer>
					{title && (
						<CustomDialogTitle
							icon={icon}
							subTitle={subTitle}
							title={title}
							onClose={handleClose}
						/>
					)}
					<SheetContent>{children}</SheetContent>
					{actions && <SheetActions>{actions}</SheetActions>}
				</SheetContainer>
			</BottomSheet>
		)
	}

	return (
		<Dialog open={open} fullWidth onClose={handleClose}>
			{title && (
				<CustomDialogTitle icon={icon} subTitle={subTitle} title={title} onClose={handleClose} />
			)}
			{children}
			{actions && <DialogActions>{actions}</DialogActions>}
		</Dialog>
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

const SheetActions = styled(DialogActions)`
	justify-content: 'space-between';
`
