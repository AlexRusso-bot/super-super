import styled from '@emotion/styled'
import CorporateFareIcon from '@mui/icons-material/CorporateFare'
import WorkOutlineIcon from '@mui/icons-material/WorkOutline'
import { Avatar, Box, Chip, Stack, Typography } from '@mui/material'

import { statusColor, tenureString, formatDate } from '../utils'

import type { ProfileData } from '@pages/Profile/ClanWidget/model'

export interface ProfileWidgetProps {
	startDate: Date
	fullName: string
	photoUrl?: string
	status?: ProfileData['status']
	position?: string
	department?: string
	project?: { name: string; role?: string }
	company?: string
}

export const Header = ({
	startDate,
	fullName,
	photoUrl,
	status,
	position,
	department,
	project,
	company,
}: ProfileWidgetProps) => {
	const tenure = tenureString(startDate)
	const startDateLabel = formatDate(startDate)

	return (
		<Container>
			<Box position="relative">
				<Avatar alt={fullName} src={photoUrl} sx={{ width: 64, height: 64 }} />
				<Box
					sx={{
						position: 'absolute',
						bottom: 0,
						right: -2,
						width: 12,
						height: 12,
						borderRadius: '50%',
						bgcolor: statusColor(status),
						border: theme => `2px solid ${theme.palette.background.paper}`,
					}}
				/>
			</Box>
			<InfoContainer>
				<StretchRow>
					<Typography title={fullName} variant="text_lg_bold" noWrap>
						{fullName}
					</Typography>
					<Stack alignItems="center" direction="row" spacing={1}>
						<Typography color="text.secondary" variant="text_xs_regular">
							С {startDateLabel}
						</Typography>
						{tenure && <Chip color="primary" label={<Typography variant="text_xs_regular">{tenure}</Typography>} size="small" />}
					</Stack>
				</StretchRow>
				<Typography color="text.secondary" noWrap>
					{position}
					{department ? ` • ${department}` : ''}
				</Typography>
				<Stack alignItems="center" direction="row" spacing={1}>
					{project?.name && (
						<Stack alignItems="center" direction="row" spacing={0.5}>
							<WorkOutlineIcon fontSize="small" />
							<Typography color="text.secondary">
								{project.name}
								{project.role ? ` (${project.role})` : ''}
							</Typography>
						</Stack>
					)}
					{company && (
						<Stack alignItems="center" direction="row" spacing={0.5}>
							<CorporateFareIcon fontSize="small" />
							<Typography color="text.secondary">{company}</Typography>
						</Stack>
					)}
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
