import styled from '@emotion/styled'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { IconButton, Typography, Tooltip } from '@mui/material'
import { alpha } from '@mui/material/styles'

import {
	buildMonthGrid,
	isInSameMonth,
	startOfMonth,
	addDays,
	compareISO,
	parseISODate,
	toISODate,
	isWeekend,
} from '../utils/date'
import { formatDateRu } from '../utils/formatting'

import type { ISODate, DateRange, PtoStatus } from '../model/types'
import React from 'react'

export interface CalendarMonthProps {
	/** Любой день целевого месяца (YYYY-MM-DD) */
	month: ISODate
	/** Выбранный диапазон (опционально) */
	selected?: DateRange | null
	/** Коллбэк изменения диапазона */
	onChange?: (range: DateRange) => void
	/** Переход по месяцам */
	handleMonthChange?: (month: ISODate) => void
	/** Начало недели: 1 — Пн (по умолчанию), 0 — Вс */
	weekStartsOn?: 0 | 1
	/** Подсветка заявок/OOO по дням */
	highlights?: { range: DateRange; status: PtoStatus }[]
	/** Праздничные дни */
	holidays?: ISODate[]
	/** Блокировка дней */
	disabled?: (day: ISODate) => boolean
	/** Локальная подпись заголовка (по умолчанию русская) */
	renderTitle?: (month: ISODate) => React.ReactNode
}

const DAY_NAMES_RU = {
	1: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
	0: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
} as const

const statusPriority: Record<PtoStatus, number> = {
	approved: 3,
	requested: 2,
	rejected: 1,
	cancelled: 0,
	draft: 0,
}

const statusColor = (theme: any, s: PtoStatus) => {
	switch (s) {
		case 'approved': {
			return theme.palette.success.main
		}
		case 'requested': {
			return theme.palette.info.main
		}
		case 'rejected': {
			return theme.palette.error.main
		}
		default: {
			return theme.palette.text.disabled
		}
	}
}

const normalize = (a: ISODate, b: ISODate): DateRange =>
	compareISO(a, b) <= 0 ? { from: a, to: b } : { from: b, to: a }

const addMonths = (iso: ISODate, n: number): ISODate => {
	const d = parseISODate(startOfMonth(iso))
	d.setUTCMonth(d.getUTCMonth() + n, 1)
	return toISODate(d)
}

const isSame = (a?: ISODate, b?: ISODate) => !!a && !!b && compareISO(a, b) === 0
const inRange = (day: ISODate, r?: DateRange | null) =>
	!!r && compareISO(day, r.from) >= 0 && compareISO(day, r.to) <= 0

const hasHoliday = (day: ISODate, holidays?: ISODate[]) =>
	!!holidays?.some(h => isSame(h, day))

const dayHighlight = (
	day: ISODate,
	highlights?: { range: DateRange; status: PtoStatus }[]
): PtoStatus | null => {
	if (!highlights || highlights.length === 0) return null
	let best: { s: PtoStatus; p: number } | null = null
	for (const h of highlights) {
		if (inRange(day, h.range)) {
			const pr = statusPriority[h.status]
			if (!best || pr > best.p) best = { s: h.status, p: pr }
		}
	}
	return best?.s ?? null
}

const formatMonthTitleRu = (month: ISODate) => {
	const d = parseISODate(startOfMonth(month))
	return new Intl.DateTimeFormat('ru-RU', {
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(d)
}

export const CalendarMonth: React.FC<CalendarMonthProps> = ({
																											 month,
																											 selected,
																											 onChange,
																											 handleMonthChange,
																											 weekStartsOn = 1,
																											 highlights,
																											 holidays,
																											 disabled,
																											 renderTitle,
																										 }) => {
	const [anchor, setAnchor] = React.useState<ISODate | null>(null)
	const [hover, setHover] = React.useState<ISODate | null>(null)
	const gridMonth = startOfMonth(month)
	const days = buildMonthGrid(gridMonth, weekStartsOn)

	// предварительный диапазон при выборе
	const preview = anchor && hover ? normalize(anchor, hover) : null

	const handleDayClick = (day: ISODate) => {
		if (disabled?.(day)) return
		if (anchor) {
			const range = normalize(anchor, day)
			onChange?.(range)
			setAnchor(null)
			setHover(null)
		} else {
			setAnchor(day)
			setHover(day)
		}
	}

	const handlePrev = () => handleMonthChange?.(addMonths(gridMonth, -1))
	const handleNext = () => handleMonthChange?.(addMonths(gridMonth, +1))

	// клавиатура: стрелки двигают hover; Space/Enter — фиксация точек
	const [focusDay, setFocusDay] = React.useState<ISODate | null>(days[0] ?? null)
	const moveFocus = (deltaDays: number) => {
		if (!focusDay) return
		const next = toISODate(addDays(focusDay, deltaDays) as any)
		setFocusDay(next)
		if (anchor) setHover(next)
	}
	const onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = e => {
		switch (e.key) {
			case 'ArrowLeft': {
				e.preventDefault()
				moveFocus(-1)
				break
			}
			case 'ArrowRight': {
				e.preventDefault()
				moveFocus(1)
				break
			}
			case 'ArrowUp': {
				e.preventDefault()
				moveFocus(-7)
				break
			}
			case 'ArrowDown': {
				e.preventDefault()
				moveFocus(7)
				break
			}
			case ' ':
			case 'Enter': {
				e.preventDefault()
				if (focusDay) handleDayClick(focusDay)
				break
			}
			default: { /* empty */ }
		}
	}

	return (
		<Root aria-label="Календарь месяца" role="group" onKeyDown={onKeyDown}>
			<Header>
				<IconButton aria-label="Предыдущий месяц" size="small" onClick={handlePrev}>
					<ChevronLeftIcon fontSize="small" />
				</IconButton>
				<Title variant="subtitle1">
					{renderTitle ? renderTitle(gridMonth) : formatMonthTitleRu(gridMonth)}
				</Title>
				<IconButton aria-label="Следующий месяц" size="small" onClick={handleNext}>
					<ChevronRightIcon fontSize="small" />
				</IconButton>
			</Header>

			<WeekHead>
				{DAY_NAMES_RU[weekStartsOn].map(d => (
					<WeekCell key={d}>{d}</WeekCell>
				))}
			</WeekHead>

			<Grid
				aria-label="Сетка дней"
				tabIndex={0}
				onBlur={() => !anchor && setHover(null)}
			>
				{days.map(day => {
					const outside = !isInSameMonth(day, gridMonth)
					const weekend = isWeekend(day)
					const disabledDay = !!disabled?.(day)

					const sel = selected && inRange(day, selected)
					const prev = inRange(day, preview)
					const isStart = selected && isSame(day, selected.from)
					const isEnd = selected && isSame(day, selected.to)
					const isPrevStart = preview && isSame(day, preview.from)
					const isPrevEnd = preview && isSame(day, preview.to)
					const holiday = hasHoliday(day, holidays)
					const hi = dayHighlight(day, highlights)

					const focused = isSame(day, focusDay as any)

					return (
						<DayButton
							key={day}
							aria-label={formatDateRu(day, { short: false, withYear: true })}
							data-disabled={disabledDay ? 'true' : undefined}
							data-end={isEnd ? 'true' : undefined}
							data-focused={focused ? 'true' : undefined}
							data-outside={outside ? 'true' : undefined}
							data-prev={prev ? 'true' : undefined}
							data-prev-end={isPrevEnd ? 'true' : undefined}
							data-prev-start={isPrevStart ? 'true' : undefined}
							data-selected={sel ? 'true' : undefined}
							data-start={isStart ? 'true' : undefined}
							data-weekend={weekend ? 'true' : undefined}
							disabled={disabledDay}
							type="button"
							onClick={() => handleDayClick(day)}
							onMouseEnter={() => {
								setFocusDay(day)
								if (anchor) setHover(day)
							}}
						>
							<Tooltip title={formatDateRu(day, { short: false, withYear: true })}>
								<DayInner>
									<DayNumber>{parseISODate(day).getUTCDate()}</DayNumber>

									{holiday && <HolidayDot />}

									{hi && <HighlightBar data-variant={hi} />}
								</DayInner>
							</Tooltip>
						</DayButton>
					)
				})}
			</Grid>
		</Root>
	)
}

const Root = styled('div')`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Header = styled('div')`
  display: grid;
  grid-template-columns: 32px 1fr 32px;
  align-items: center;
  justify-items: center;
`

const Title = styled(Typography)`
  text-transform: capitalize;
`

const WeekHead = styled('div')`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  align-items: center;
  gap: 2px;
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.875rem;
`

const WeekCell = styled('div')`
  text-align: center;
`

const Grid = styled('div')`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  outline: none;
`

const DayButton = styled('button')`
  position: relative;
  display: block;
  inline-size: 100%;
  aspect-ratio: 1 / 1; /* квадратные ячейки */
  border: 0;
  border-radius: 10px;
  background: ${({ theme }) => theme.palette.background.paper};
  color: ${({ theme }) => theme.palette.text.primary};
  cursor: pointer;
  padding: 0;
  transition: background-color .15s ease, box-shadow .15s ease, color .15s ease;

  &[data-outside='true'] {
    color: ${({ theme }) => theme.palette.text.disabled};
    opacity: 0.6;
  }
  &[data-weekend='true'] {
    background: ${({ theme }) => alpha(theme.palette.action.hover, 0.35)};
  }
  &[data-disabled='true'] {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:hover {
    background: ${({ theme }) => theme.palette.action.hover};
  }

  &[data-focused='true'] {
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.25)};
  }

  /* Выбранный и превью диапазоны */
  &[data-selected='true'],
  &[data-prev='true'] {
    background: ${({ theme }) => alpha(theme.palette.primary.main, 0.12)};
  }

  /* Края диапазонов (скругляем сильнее) */
  &[data-start='true'],
  &[data-prev-start='true'] {
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    background: ${({ theme }) => alpha(theme.palette.primary.main, 0.18)};
  }
  &[data-end='true'],
  &[data-prev-end='true'] {
    border-top-right-radius: 16px;
    border-bottom-right-radius: 16px;
    background: ${({ theme }) => alpha(theme.palette.primary.main, 0.18)};
  }
`

const DayInner = styled('div')`
  position: relative;
  inline-size: 100%;
  block-size: 100%;
  display: grid;
  place-items: center;
`

const DayNumber = styled('span')`
  font-size: 0.95rem;
  font-weight: 500;
`

const HolidayDot = styled('span')`
  position: absolute;
  left: 6px;
  top: 6px;
  inline-size: 6px;
  block-size: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.palette.warning.main};
`

const HighlightBar = styled('span')`
  position: absolute;
  left: 12%;
  right: 12%;
  bottom: 6px;
  block-size: 4px;
  border-radius: 4px;

  &[data-variant='approved']  { background: ${({ theme }) => statusColor(theme, 'approved')}; }
  &[data-variant='requested'] { background: ${({ theme }) => statusColor(theme, 'requested')}; }
  &[data-variant='rejected']  { background: ${({ theme }) => statusColor(theme, 'rejected')}; }
  &[data-variant='cancelled'] { background: ${({ theme }) => statusColor(theme, 'cancelled')}; }
  &[data-variant='draft']     { background: ${({ theme }) => statusColor(theme, 'draft')}; }
`
