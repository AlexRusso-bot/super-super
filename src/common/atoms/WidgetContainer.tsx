import { alpha, styled } from '@mui/material'

import { Card } from './Card'

export const WidgetContainer = styled(Card, {
	shouldForwardProp: prop => prop !== 'maxHeight',
})<{ maxHeight?: string }>`
	max-height: ${({ maxHeight }) => (maxHeight ? `${maxHeight}px` : 'auto')};
	height: fit-content;
	width: fit-content;
	overflow: auto;
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.05)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};

	@media (max-width: 425px) {
		width: 100%;
	}
`
