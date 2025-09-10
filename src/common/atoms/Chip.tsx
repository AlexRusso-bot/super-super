import { Chip as MuiChip, styled, Typography } from '@mui/material'

import type { ChipProps } from '@mui/material'
import type { ReactNode } from 'react'

export const ChipStyled = styled(MuiChip)`
	width: fit-content;
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	border: 1px solid ${({ theme }) => theme.palette.divider};
	background-color: ${({ theme }) => theme.palette.secondary.main};

	.MuiChip-label {
		padding-inline: 8px;
	}
`

interface Props {
	label: ReactNode
	color?: ChipProps['color']
	variant?: ChipProps['variant']
}

export const Chip = ({ label, color = 'primary', variant = 'outlined' }: Props) => (
	<ChipStyled
		color={color}
		label={<Typography variant="text_xs_regular">{label}</Typography>}
		size="small"
		variant={variant}
	/>
)
