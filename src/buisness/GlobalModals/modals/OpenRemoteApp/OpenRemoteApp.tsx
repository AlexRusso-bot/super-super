import { Suspense, useEffect, useState } from 'react'
import styled from '@emotion/styled'
import Close from '@mui/icons-material/Close'
import { Box, Fab } from '@mui/material'

import { ModernModule } from '../ModernModule'
import { RemoteModal } from '@common'

import { AppLoading } from './AppLoading'

interface Props {
	open: boolean
	onClose: () => void
	appId: string
}

export const OpenRemoteApp = ({ open, onClose: handleClose, appId }: Props) => {
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		setInterval(() => {
			fetch("/api/garm")
		}, 2000)
	}, [])

	setTimeout(() => {
		setLoading(false)
	}, 2000)

	return (
		<RemoteModal height="100%" open={open} title="Open App" full onClose={handleClose}>
			<Box sx={{ position: 'relative', height: '100%' }}>
				<Suspense fallback={null}>
					<ModernModule appId={appId} />
				</Suspense>

				{loading && (
					<LoadingOverlay>
						<AppLoading appId={appId} />
					</LoadingOverlay>
				)}

				<FabContainer>
					<Fab aria-label="add" onClick={handleClose}>
						<Close fontSize="large" />
					</Fab>
				</FabContainer>
			</Box>
		</RemoteModal>
	)
}

const LoadingOverlay = styled(Box)`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: white; /* или theme.bg */
	z-index: 10;
`

const FabContainer = styled(Box)`
	position: fixed;
	right: 10px;
	bottom: 10px;
	z-index: 999;
`
