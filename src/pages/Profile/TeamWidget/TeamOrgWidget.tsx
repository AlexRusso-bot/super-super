import styled from '@emotion/styled'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import PersonIcon from '@mui/icons-material/Person'
import { Avatar, Box, Chip, IconButton, Tooltip, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

import { Card } from '@common'

import { formatDate } from './utils'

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
		<Typography color="text.secondary" variant="text_md_regular">
			Команда
		</Typography>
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
						<RoleChip color="primary" label={m.role} size="small" />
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

		<Typography color="text.secondary" variant="text_md_regular">
			Ближайшие дни рождения
		</Typography>
		<ColumnContainer>
			{members
				.filter(m => !!m.birthday)
				.slice(0, 6)
				.map(m => (
					<PersonCard key={m.id}>
						<NameRow>
							<AvatarWrap>
								<Avatar alt={m.fullName} src={m.photoUrl} />
							</AvatarWrap>
							<Typography title={m.fullName} variant="text_sm_regular" noWrap>
								{m.fullName}
							</Typography>
						</NameRow>
						<Typography variant="text_sm_regular">{formatDate(m.birthday)}</Typography>
					</PersonCard>
				))}
		</ColumnContainer>
	</WidgetContainer>
)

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

const NameRow = styled(Box)`
	display: flex;
	align-items: center;
	min-width: 0; /* позволяет обрезать имя, если оно длинное */
	gap: ${({ theme }) => theme.spacing(2)};
`

const RoleChip = styled(Chip)`
	height: 22px;
	border-radius: 999px;

	.MuiChip-label {
		padding-inline: 8px;
	}
`

const Actions = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(0.5)};
	flex: 0 0 auto;
`
