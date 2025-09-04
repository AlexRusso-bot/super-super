import { alpha, Box, styled, Typography } from '@mui/material'

import type { ReactNode } from 'react'

interface Props {
	title: string
	subtitle?: string
	startIcon: ReactNode
	actions: ReactNode
}

export const PersonCard = ({ title, subtitle, startIcon, actions }: Props) => (
	<PersonCardContainer>
		<Row>
			{startIcon}
			<InfoBlock>
				<Typography title={title} variant="text_sm_regular" noWrap>
					{title}
				</Typography>
				<Typography color="text.secondary" variant="text_xs_regular">
					{subtitle}
				</Typography>
			</InfoBlock>
		</Row>
		<Row>{actions}</Row>
	</PersonCardContainer>
)

const PersonCardContainer = styled(Box)`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: ${({ theme }) => theme.spacing(1)};
	box-sizing: border-box;
	width: 100%;
	border: 1px solid ${({ theme }) => theme.palette.divider};
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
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

const Row = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(2)};
`
const InfoBlock = styled(Box)`
	display: flex;
	flex-direction: column;
`
