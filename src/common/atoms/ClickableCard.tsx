import styled from '@emotion/styled'
import { alpha, Box } from '@mui/material'

export const ClickableCard = styled(Box, {
	shouldForwardProp: prop =>
		prop !== 'flexDirection' && prop !== 'justifyContent' && prop !== 'alignItems',
})<{
	flexDirection?: 'row' | 'column'
	justifyContent?: 'flex-start' | 'space-between'
	alignItems?: string
}>`
	cursor: pointer;
	display: flex;
	align-items: ${({ alignItems }) => alignItems || `flex-start`};
	justify-content: ${({ justifyContent }) => justifyContent || `space-between`};
	flex-direction: ${({ flexDirection }) => flexDirection || `row`};
	gap: ${({ theme }) => theme.spacing(1)};
	width: 100%;
	border: 1px solid ${({ theme }) => theme.palette.divider};
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	box-sizing: border-box; // Ensures padding is included in the width and height
	background-color: ${({ theme }) => theme.palette.background.paper};
	transition:
		border-color 0.15s ease,
		background-color 0.15s ease,
		box-shadow 0.15s ease;

	&:hover {
		background-color: ${({ theme }) => theme.palette.action.hover};
		border-color: ${({ theme }) => theme.palette.primary.light};
	}

	&:focus-visible {
		outline: none;
		box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
	}
`
