import { Box, styled, Typography } from '@mui/material'

import { Card } from '@common'

interface Props {
	icon: React.ReactNode
	label: string
	value: string
}

export const CompanyInfoCard = ({ icon, label, value }: Props) => (
	<CardContainer>
		<Box alignItems="center" display="flex" gap={1}>
			{icon}
			<Typography color="text.secondary" variant="text_xs_regular">
				{label}
			</Typography>
		</Box>
		<Typography variant="header_xs_bold">{value}</Typography>
	</CardContainer>
)

CompanyInfoCard.displayName = 'CompanyInfoCard'

const CardContainer = styled(Card)`
	width: 190px;
	background-color: ${({ theme }) => theme.palette.secondary.main};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
	@media (max-width: 425px) {
		width: auto;
	}
`
