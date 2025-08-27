import { Button as ButtonMui, styled } from '@mui/material'

import type { ReactNode } from 'react'

interface Props {
	children: ReactNode
	color?: 'primary' | 'secondary'
	variant?: 'text' | 'outlined' | 'contained'
}

export const Button = ({ children, color, variant = 'contained' }: Props) => (
		<ButtonStyled color={color} size="small" variant={variant}>
			{children}
		</ButtonStyled>
	)

export const ButtonStyled = styled(ButtonMui)`
	text-transform: none;
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
`
