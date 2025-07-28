import { useState } from 'react'
import styled from '@emotion/styled'
import CloseIcon from '@mui/icons-material/Close'
import InstallDesktopIcon from '@mui/icons-material/InstallDesktopRounded'
import InstallMobileIcon from '@mui/icons-material/InstallMobileRounded'
import { Box, Typography, IconButton } from '@mui/material'
import { installAppAnimation } from '@atomazing-org/design-system'

import { usePwaInstall } from '@hooks'
import { useAppSelector } from '@store'
import { systemInfo } from '@utils'

export const PwaInstallBanner = () => {
	const { showDefaultInstallPrompt, showIosInstallPrompt } = useAppSelector(state => state.pwa)
	const { handleInstall } = usePwaInstall()
	const [isOpen, setIsOpen] = useState(true)

	if ((showDefaultInstallPrompt || showIosInstallPrompt) && isOpen)
		return (
			<Wrapper onClick={handleInstall}>
				<Content>
					<InstallButton>
						<IconButton color="inherit" size="small">
							{systemInfo.os === 'Android' ? (
								<InstallMobileIcon />
							) : (
								<InstallDesktopIcon className="InstallDesktopRoundedIcon" />
							)}
						</IconButton>
						&nbsp; Install App
					</InstallButton>
					<CloseButton
						aria-label="Close"
						color="inherit"
						size="small"
						onClick={e => {
							e.stopPropagation()
							setIsOpen(false)
						}}
					>
						<CloseIcon fontSize="small" />
					</CloseButton>
				</Content>
			</Wrapper>
		)

	return null
}

const Wrapper = styled(Box)`
	position: relative;
	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;
	background: linear-gradient(
		to bottom,
		${({ theme }) => theme.palette.primary.main} -200%,
		${({ theme }) => theme.palette.secondary.main} 100%
	);
	color: ${({ theme }) => theme.palette.secondary.contrastText};
	transition: background 0.3s ease;

	&:hover {
		background: linear-gradient(
			to bottom right,
			${({ theme }) => theme.palette.primary.main},
			${({ theme }) => theme.palette.secondary.main}
		);
	}
`

const Content = styled(Box)`
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
`

const InstallButton = styled(Typography)`
	display: flex;
	align-items: center;
	font-weight: 500;
	cursor: pointer;

	&:hover svg.InstallDesktopRoundedIcon {
		animation: ${installAppAnimation} 0.8s ease-in alternate;
	}
`

const CloseButton = styled(IconButton)`
	position: absolute;
	right: 8px;
	top: 50%;
	transform: translateY(-50%);
`
