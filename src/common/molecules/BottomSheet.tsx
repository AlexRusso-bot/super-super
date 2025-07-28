import styled from '@emotion/styled'
import { Box, SwipeableDrawer } from '@mui/material'

import type { ReactNode } from 'react'

interface BottomSheetProps {
	open: boolean
	onClose: () => void
	onOpen?: () => void
	children: ReactNode
	height?: number | string
}

export const BottomSheet = ({
	open,
	onClose: handleClose,
	onOpen: handleOpen,
	children,
	height = 300,
}: BottomSheetProps) => (
	<StyledDrawer
		anchor="bottom"
		height={height}
		open={open}
		onClose={handleClose}
		onOpen={handleOpen ?? (() => {})}
	>
		<Container>
			<SheetHeader />
			<Content>{children}</Content>
		</Container>
	</StyledDrawer>
)

// Extend SwipeableDrawer with custom props
const StyledDrawer = styled(SwipeableDrawer)<{ height: number | string }>`
	& .MuiPaper-root {
		border-bottom-left-radius: 0;
		border-bottom-right-radius: 0;
		box-shadow: ${({ theme }) => theme.shadows[6]};
		height: ${({ height }) => height};
		overflow: hidden;
	}
`

const Container = styled(Box)`
	display: flex;
	flex-direction: column;
	height: 100%;
`

const SheetHeader = styled(Box)`
	width: 36px;
	height: 4px;
	border-radius: 2px;
	background-color: ${({ theme }) => theme.palette.grey[400]};
	opacity: 0.6;
	margin-top: ${({ theme }) => theme.spacing(1)};
	margin-bottom: ${({ theme }) => theme.spacing(2)};
	margin-left: auto;
	margin-right: auto;
`

const Content = styled(Box)`
	flex: 1;
	overflow-y: auto;
`
