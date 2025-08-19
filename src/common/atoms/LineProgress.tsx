import { alpha, styled } from '@mui/material'

export const LineProgress = styled('div', {
	shouldForwardProp: prop => prop !== 'size',
})<{ size: 'small' | 'medium' | 'large' }>`
	.MuiLinearProgress-root {
		height: ${({ size }) => (size === 'medium' ? '10px' : size === 'small' ? '8px' : '12px')};
		border-radius: 999px;
		background: ${({ theme }) => alpha(theme.palette.text.secondary, 0.15)};
		overflow: hidden;
	}
	.MuiLinearProgress-bar {
		border-radius: 999px;
	}

	&[data-low='true'] .MuiLinearProgress-bar {
		background-color: ${({ theme }) => theme.palette.warning.main};
	}
`
