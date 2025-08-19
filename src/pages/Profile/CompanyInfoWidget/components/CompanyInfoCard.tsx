import { alpha, Box, styled, Typography } from '@mui/material'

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
			<Typography color="text.secondary" variant="text_sm_regular">
				{label}
			</Typography>
		</Box>
		<Typography variant="header_md_bold">{value}</Typography>
	</CardContainer>
)

CompanyInfoCard.displayName = 'CompanyInfoCard'

const CardContainer = styled(Card)`
	width: 250px;
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.1)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`
