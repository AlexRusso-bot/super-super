import styled from '@emotion/styled'
import Addcon from '@mui/icons-material/Add'
import {
	Box,
	IconButton as IconButtonMui,
	ToggleButton as ToggleButtonMui,
	ToggleButtonGroup,
	Tooltip,
	Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { PersonCard } from '@buisness'
import { Card, Chip, TextField, UserAvatar } from '@common'

import { formatDate, isSameDay } from './utils'

import type { Member } from './model'

export interface Props {
	members: Member[]
}

export const BirthdaysWidget = ({ members }: Props) => {
	
	const getActions = (birthday: Date) => (
		<Typography color="text.secondary" variant="text_xs_regular">
			{isSameDay(birthday) === 0 ? (
				<Chip color="success" label="День рождения" />
			) : (
				formatDate(birthday, { showFutureRelative: true })
			)}
		</Typography>
	)

	return (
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
						<PersonCard
							key={m.id}
							actions={getActions(m.birthday)}
							startIcon={<UserAvatar alt={m.fullName} size={36} src={m.photoUrl} />}
							subtitle={new Date(m.birthday).toLocaleDateString('ru-RU', {
								month: 'long',
								day: 'numeric',
							})}
							title={m.fullName}
						/>
					))}
			</ColumnContainer>
		</WidgetContainer>
	)
}

const ToggleButton = styled(ToggleButtonMui)`
	width: 100%;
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

const ColumnContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const ToggleButtonGroupStyled = styled(ToggleButtonGroup)`
	& .MuiToggleButton-root {
		${({ theme }) => theme.typography.text_sm_regular};
		text-transform: none;
	}
`
