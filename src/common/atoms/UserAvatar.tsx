import styled from '@emotion/styled'
import { Avatar, css } from '@mui/material'
import { pulseAnimation } from '@atomazing-org/design-system'

import type { AvatarProps, CSSProperties } from '@mui/material'

interface UserAvatarProps {
	size: CSSProperties['height']
	pulse?: boolean
}

const UnstyledAvatar = ({ ...props }: AvatarProps) => (
	<Avatar slotProps={{ img: { loading: 'lazy' } }} translate="no" {...props} />
)

export const UserAvatar = styled(UnstyledAvatar, {
	shouldForwardProp: prop => prop !== 'pulse', // Prevent 'pulse' from being passed to the DOM
})<UserAvatarProps>`
	color: #ffffff;
	background: ${({ theme }) => (theme.darkMode ? '#5e5e65' : '#8c919c')} !important;
	transition: 0.3s background;
	font-weight: 500;
	width: ${({ size }) => size};
	height: ${({ size }) => size};
	font-size: ${({ size }) => `calc(${size} / 4)`};
	${({ pulse, theme }) =>
		pulse &&
		css`
			animation: ${pulseAnimation(theme.darkMode ? '#5e5e65' : '#8c919c', 10)} 1.2s infinite;
		`}
`
