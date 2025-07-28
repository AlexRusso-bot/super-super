import styled from '@emotion/styled'
import { Box } from '@mui/material'
import { getFontColor } from '@atomazing-org/design-system'

interface ColorElementProps {
	clr?: string
	secondClr?: string
	disableHover?: boolean
}

export const ColorElement = styled(Box)<ColorElementProps>`
	background: ${({ clr, secondClr }) =>
		clr
			? secondClr
				? `linear-gradient(135deg, ${clr} 50%, ${secondClr} 50%)`
				: clr
			: 'transparent'};

	color: ${({ clr }) => (clr ? getFontColor(clr) : 'transparent')};
	border: none;
	border-radius: 100%;
	cursor: pointer;
	width: 24px;
	height: 24px;

	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	transition:
		0.2s all,
		0s border;
	transform: scale(1);

	&:focus-visible {
		outline: 4px solid ${({ theme }) => theme.palette.primary.main};
	}

	&:hover {
		/* transform: scale(1.05); */
		box-shadow: ${({ clr, disableHover }) => (disableHover ? 'none' : `0 0 12px ${clr}`)};
		/* outline: none; */
	}
`
