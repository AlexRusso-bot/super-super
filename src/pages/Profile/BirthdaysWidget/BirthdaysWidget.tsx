import styled from '@emotion/styled'
import Addcon from '@mui/icons-material/Add'
import {
	Avatar,
	Box,
	IconButton as IconButtonMui,
	ToggleButton as ToggleButtonMui,
	ToggleButtonGroup,
	Tooltip,
	Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { Card, Chip, TextField } from '@common'

import { formatDate, isSameDay } from './utils'

import type { Member } from './model'

export interface Props {
	members: Member[]
}

export const BirthdaysWidget = ({ members }: Props) => (
	<WidgetContainer>
		<Header>
			<Typography variant="text_lg_bold">Дни рождения</Typography>
			<Tooltip title="Добавить коллег">
				<IconButton aria-label="Добавить коллег в список" size="small">
					<Addcon fontSize="small" />
				</IconButton>
			</Tooltip>
		</Header>
		<ToggleButtonGroupStyled color="primary" size="small" value="all">
			<ToggleButton value="month">В этом месяце</ToggleButton>
			<ToggleButton value="all">Все время</ToggleButton>
		</ToggleButtonGroupStyled>
		<TextField label="Поиск по имени" size="small" variant="outlined" />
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
							<InfoBlock>
								<Typography title={m.fullName} variant="text_sm_regular" noWrap>
									{m.fullName}
								</Typography>
								<Typography color="text.secondary" variant="text_xs_regular">
									{new Date(m.birthday).toLocaleDateString('ru-RU', {
										month: 'long',
										day: 'numeric',
									})}
								</Typography>
							</InfoBlock>
						</NameRow>
						<ActionRow>
							<Typography color="text.secondary" variant="text_xs_regular">
								{isSameDay(m.birthday) === 0 ? (
									<Chip color="success" label="День рождения" />
								) : (
									formatDate(m.birthday, { showFutureRelative: true })
								)}
							</Typography>
						</ActionRow>
					</PersonCard>
				))}
		</ColumnContainer>
	</WidgetContainer>
)

const ToggleButton = styled(ToggleButtonMui)`
	width: 100%;
`

const InfoBlock = styled(Box)`
	display: flex;
	flex-direction: column;
	min-width: 0;
`

const Header = styled(Box)`
	display: flex;
	width: 100%;
	justify-content: space-between;
	align-items: center;
`

const IconButton = styled(IconButtonMui)`
	background-color: ${({ theme }) => theme.palette.secondary.main};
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

const NameRow = styled(Box)`
	display: flex;
	align-items: center;
	min-width: 0; /* позволяет обрезать имя, если оно длинное */
	gap: ${({ theme }) => theme.spacing(2)};
`

const ActionRow = styled(Box)`
	display: flex;
	align-items: center;
	min-width: 0; /* позволяет обрезать имя, если оно длинное */
	gap: ${({ theme }) => theme.spacing(2)};
`

const ToggleButtonGroupStyled = styled(ToggleButtonGroup)`
	& .MuiToggleButton-root {
		${({ theme }) => theme.typography.text_sm_regular};
		text-transform: none;
	}
`
