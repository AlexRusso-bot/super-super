import { Button as ButtonMui, styled } from '@mui/material'

import type { ReactNode } from 'react'

interface Props {
	children: ReactNode
	color?: 'primary' | 'secondary'
	variant?: 'text' | 'outlined' | 'contained'
	startIcon?: ReactNode
}

export const Button = ({ children, color, variant = 'contained', startIcon }: Props) => (
	<ButtonStyled color={color} size="small" variant={variant}>
		{startIcon && startIcon}
		{children}
	</ButtonStyled>
)

export const ButtonStyled = styled(ButtonMui)`
	display: flex;
	align-items: center;
	text-transform: none;
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	gap: ${({ theme }) => theme.spacing(1)};
`
