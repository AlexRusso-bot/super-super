import styled from '@emotion/styled'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import PersonIcon from '@mui/icons-material/Person'
import {
	Avatar,
	Box,
	ToggleButton as ToggleButtonMui,
	ToggleButtonGroup,
	Typography,
	Stack,
	Tooltip,
	IconButton,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { PersonCard } from '@buisness'
import { Card, Chip, TextField, UserAvatar } from '@common'

import type { Member } from './model'

interface Props {
	members: Member[]
	onOpenProfile?: (id: string) => void
	onOpenChat?: (id: string) => void
}

export const TeamOrgWidget = ({ members, onOpenProfile, onOpenChat }: Props) => {
	const getActions = (id: string, role: string, grade: string) => (
		<Actions>
			<Chip color="primary" label={role} />
			<Chip color="primary" label={grade} />
			<Tooltip title="Профиль">
				<IconButton size="small" onClick={() => onOpenProfile?.(id)}>
					<PersonIcon fontSize="small" />
				</IconButton>
			</Tooltip>
			<Tooltip title="Написать">
				<IconButton size="small" onClick={() => onOpenChat?.(id)}>
					<ChatBubbleOutlineIcon fontSize="small" />
				</IconButton>
			</Tooltip>
		</Actions>
	)

	return (
		<WidgetContainer>
			<Typography variant="text_lg_bold">Команда</Typography>
			<Container>
				<Box position="relative">
					<Avatar sx={{ background: '#006837', width: 64, height: 64 }}>S</Avatar>
				</Box>
				<InfoContainer>
					<StretchRow>
						<Typography variant="text_lg_bold" noWrap>
							Sber
						</Typography>
					</StretchRow>
					<Stack alignItems="center" direction="row" spacing={1}>
						<Typography color="text.secondary">Проект: Deal Executive Summary</Typography>
					</Stack>
				</InfoContainer>
			</Container>

			<ToggleButtonGroupStyled color="primary" size="small" value="team">
				<ToggleButton value="all">Все</ToggleButton>
				<ToggleButton value="team">Моя команда</ToggleButton>
			</ToggleButtonGroupStyled>
			<TextField label="Поиск по имени" size="small" variant="outlined" />
			<ColumnContainer>
				{members.map(m => (
					<PersonCard
						key={m.id}
						actions={getActions(m.id, m.role, m.grade)}
						startIcon={<UserAvatar alt={m.fullName} size={36} src={m.photoUrl} />}
						title={m.fullName}
					/>
				))}
			</ColumnContainer>
		</WidgetContainer>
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

const WidgetContainer = styled(Card)`
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.05)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`

const ColumnContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const ToggleButton = styled(ToggleButtonMui)`
	width: 100%;
`

const Actions = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(0.5)};
	@media (max-width: 768px) {
		max-width: 150px;
		flex-wrap: wrap-reverse;
		justify-content: end;
	}
`

const ToggleButtonGroupStyled = styled(ToggleButtonGroup)`
	& .MuiToggleButton-root {
		${({ theme }) => theme.typography.text_sm_regular};
		text-transform: none;
	}
`
