import styled from '@emotion/styled'
import { Avatar, Box, Stack, Typography } from '@mui/material'

import { tenureString, formatDate } from '../utils'
import { Chip } from '@common'

export interface ProfileWidgetProps {
	startDate: Date
	fullName: string
	photoUrl?: string
	position?: string
	department?: string
}

export const Header = ({
	startDate,
	fullName,
	photoUrl,
	position,
	department,
}: ProfileWidgetProps) => {
	const tenure = tenureString(startDate)
	const startDateLabel = formatDate(startDate)

	return (
		<Container>
			<Box position="relative">
				<Avatar alt={fullName} src={photoUrl} sx={{ width: 64, height: 64 }} />
			</Box>
			<InfoContainer>
				<StretchRow>
					<Typography title={fullName} variant="text_lg_bold" noWrap>
						{fullName}
					</Typography>
				</StretchRow>
				<Typography color="text.secondary" noWrap>
					{position}
					{department ? ` • ${department}` : ''}
				</Typography>
				<Stack alignItems="center" direction="row" spacing={1}>
					<Typography color="text.secondary" variant="text_xs_regular">
						с {startDateLabel}
					</Typography>
					{tenure && <Chip color="primary" label={<Typography variant="text_xs_regular">{tenure}</Typography>} />}
				</Stack>
			</InfoContainer>
		</Container>
	)
}

const Container = styled(Box)`
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	gap: ${({ theme }) => theme.spacing(2)};
`

const StretchRow = styled(Box)`
	display: flex;
	justify-content: space-between;
	flex-wrap: wrap;
	align-items: center;
	width: 100%;
`

const InfoContainer = styled(Box)`
	width: 100%;
	gap: ${({ theme }) => theme.spacing(0.5)};
`
