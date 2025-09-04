import { useState } from 'react'
import styled from '@emotion/styled'
import Addcon from '@mui/icons-material/Add'
import { Box, Dialog, IconButton as IconButtonMui, Tooltip, Typography } from '@mui/material'

import { getVacationLabel } from '../utils'
import { PersonCard } from '@buisness'
import { Button, Chip, TextField, UserAvatar } from '@common'

import { VacationCalendar } from './VacationCalendarColleague'

import type { Colleague } from '../model'

export interface Props {
	colleagues: Colleague[]
}

export const VacationColleagues = ({ colleagues }: Props) => {
	const [openPersonId, setOpenPersonId] = useState<string | null>(null)

	return (
		<Container>
			<Header>
				<Typography variant="text_md_regular">Отпуска коллег</Typography>
			</Header>
			<Container>
				<Box alignItems="center" display="flex" gap={2}>
					<TextField label="Поиск по имени" size="small" variant="outlined" fullWidth />
					<Tooltip title="Добавить коллег">
						<IconButton aria-label="Добавить коллег в список" size="small">
							<Addcon fontSize="small" />
						</IconButton>
					</Tooltip>
				</Box>

				<ColumnContainer>
					{colleagues.slice(0, 6).map(person => (
						<PersonCard
							key={person.id}
							actions={
								person.vacations.length === 0 ? (
									<Chip color="primary" label="Не планирует" />
								) : (
									<>
										<Button variant="text">
											<Box onClick={() => setOpenPersonId(person.id)}>Посмотреть отпуск</Box>
										</Button>
										<Dialog open={openPersonId === person.id} onClose={() => setOpenPersonId(null)}>
											<VacationCalendar name={person.fullName} vacations={person.vacations} />
										</Dialog>
									</>
								)
							}
							startIcon={<UserAvatar alt={person.fullName} size={36} src={person.photoUrl} />}
							subtitle={getVacationLabel(person.vacations.length)}
							title={person.fullName}
						/>
					))}
				</ColumnContainer>
			</Container>
		</Container>
	)
}

const Header = styled(Box)`
	display: flex;
	width: 100%;
	justify-content: space-between;
	align-items: center;
`

const IconButton = styled(IconButtonMui)`
	background-color: ${({ theme }) => theme.palette.secondary.main};
`

const Container = styled(Box)`
	width: 100%;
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
