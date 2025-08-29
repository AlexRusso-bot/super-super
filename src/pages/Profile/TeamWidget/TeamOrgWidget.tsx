import styled from '@emotion/styled'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import PersonIcon from '@mui/icons-material/Person'
import {
	Avatar,
	Box,
	IconButton,
	ToggleButton as ToggleButtonMui,
	ToggleButtonGroup,
	Tooltip,
	Typography,
	Stack,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { Card, Chip, TextField } from '@common'

import type { Member } from './model'

export interface Props {
	teamName?: string
	manager?: Member
	members: Member[]
	onOpenProfile?: (id: string) => void
	onOpenChat?: (id: string) => void
	onOpenOrgMap?: () => void
}

export const TeamOrgWidget = ({ members, onOpenProfile, onOpenChat }: Props) => (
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
				<PersonCard key={m.id}>
					<NameRow>
						<AvatarWrap>
							<Avatar alt={m.fullName} src={m.photoUrl} />
						</AvatarWrap>
						<Typography title={m.fullName} variant="text_sm_regular" noWrap>
							{m.fullName}
						</Typography>
					</NameRow>
					<Actions>
						<Chip color="primary" label={m.role} />
						<Chip color="primary" label={m.grade} />
						<Tooltip title="Профиль">
							<IconButton size="small" onClick={() => onOpenProfile?.(m.id)}>
								<PersonIcon fontSize="small" />
							</IconButton>
						</Tooltip>
						<Tooltip title="Написать">
							<IconButton size="small" onClick={() => onOpenChat?.(m.id)}>
								<ChatBubbleOutlineIcon fontSize="small" />
							</IconButton>
						</Tooltip>
					</Actions>
				</PersonCard>
			))}
		</ColumnContainer>
	</WidgetContainer>
)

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

const AvatarWrap = styled(Box)`
	position: relative;

	& > .MuiAvatar-root {
		width: 36px;
		height: 36px;
	}
`

const PersonCard = styled(Box)`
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

const ColumnContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const ToggleButton = styled(ToggleButtonMui)`
	width: 100%;
`

const NameRow = styled(Box)`
	display: flex;
	align-items: center;
	min-width: 0; /* позволяет обрезать имя, если оно длинное */
	gap: ${({ theme }) => theme.spacing(2)};
`

const Actions = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(0.5)};
	flex: 0 0 auto;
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
