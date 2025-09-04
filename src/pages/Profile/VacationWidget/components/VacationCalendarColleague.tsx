import { useMemo } from 'react'
import DatePicker from 'react-datepicker'
import { Box, styled, Typography } from '@mui/material'
import { parse } from 'date-fns'
import 'react-datepicker/dist/react-datepicker.css'
import { ru } from 'date-fns/locale'

import type { Vacation } from '../model'

interface Props {
	vacations: Vacation[]
	name: string
}

export const VacationCalendar = ({ vacations, name }: Props) => {
	const highlightDates = useMemo(() => {
		const approved: Date[] = []
		const planned: Date[] = []

		for (const vac of vacations) {
			const start = parse(vac.startVacation, 'dd.MM.yyyy', new Date())
			const end = parse(vac.endVacation, 'dd.MM.yyyy', new Date())

			for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
				if (vac.status === 'approved') approved.push(new Date(d))
				else planned.push(new Date(d))
			}
		}

		const ranges: Record<string, Date[]>[] = []

		if (approved.length > 0) ranges.push({ 'react-datepicker__day--approved': approved })
		if (planned.length > 0) ranges.push({ 'react-datepicker__day--planned': planned })

		return ranges
	}, [vacations])

	return (
		<Container>
			<Typography title={name} variant="text_lg_bold">
				{name}
			</Typography>

			<Legend>
				<LegendItem>
					<LegendDot color="approved" />
					<Typography variant="body2">Одобренный</Typography>
				</LegendItem>
				<LegendItem>
					<LegendDot color="planned" />
					<Typography variant="body2">Планирует</Typography>
				</LegendItem>
			</Legend>

			<DatePicker
				highlightDates={highlightDates}
				locale={ru}
				minDate={new Date()}
				inline
				readOnly
			/>
		</Container>
	)
}

const Legend = styled(Box)`
	display: flex;
	gap: ${({ theme }) => theme.spacing(2)};
	margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const LegendItem = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const LegendDot = styled('span')<{ color: 'planned' | 'approved' }>`
	width: 12px;
	height: 12px;
	border-radius: 50%;
	background-color: ${({ theme, color }) =>
		color === 'approved' ? theme.palette.success.main : theme.palette.info.main};
`

const Container = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
`
