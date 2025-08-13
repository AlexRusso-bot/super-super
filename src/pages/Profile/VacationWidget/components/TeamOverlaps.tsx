// src/widgets/vacation/components/TeamOverlaps.tsx
import * as React from 'react'
import styled from '@emotion/styled'
import { Avatar, Tooltip, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

import {
	addDays,
	compareISO,
	isWeekend,
	iterateRange,
	maxISO,
	minISO,
	parseISODate,
	toISODate,
} from '../utils/date'
import { formatRuShort } from '../utils'

import type { ISODate, DateRange, PtoStatus, MemberCompact } from '../model/types'

export interface TeamOverlapsProps {
	/** Окно таймлайна (включительно) */
	range: DateRange
	/** Пересечения по людям */
	overlaps: {
		member: MemberCompact & { role?: string }
		periods: { range: DateRange; status: PtoStatus }[]
	}[]
	/** Праздники (подсветка дней) */
	holidays?: ISODate[]
	/** Показ заголовка внутри компонента */
	showHeader?: boolean
}

/**
 * Горизонтальный таймлайн пересечений отпусков по команде.
 * - Левая «липкая» колонка — человек (аватар, ФИО, роль)
 * - Справа — сетка дней; бары PTO с цветом по статусу
 * - Выходные/праздники подсвечены
 * - Контейнер скроллится по X, кол-во дней = длине `range`
 */
export const TeamOverlaps: React.FC<TeamOverlapsProps> = ({ range, overlaps, holidays, showHeader }) => {
	const days = React.useMemo(() => Array.from(iterateRange(range)), [range])
	const dayIndex = React.useMemo(() => {
		const map = new Map<ISODate, number>()
		for (const [i, d] of days.entries()) map.set(d, i)
		return map
	}, [days])

	const isHoliday = React.useCallback(
		(d: ISODate) => !!holidays?.some(h => h === d),
		[holidays]
	)

	const clipToRange = (r: DateRange): DateRange | null => {
		const from = maxISO(r.from, range.from)
		const to = minISO(r.to, range.to)
		if (compareISO(from, to) > 0) return null
		return { from, to }
	}

	return (
		<Root aria-label="Пересечения отпусков в команде" role="region">
			{showHeader && <Title variant="subtitle1">Пересечения в команде</Title>}

			<Viewport>
				<Grid style={{ gridTemplateColumns: `minmax(200px, 260px) repeat(${days.length}, 28px)` }}>
					{/* Заголовок дат */}
					<HeaderRow>
						<Corner />
						{days.map(d => (
							<DayHead
								key={d}
								data-holiday={isHoliday(d) ? 'true' : undefined}
								data-weekend={isWeekend(d) ? 'true' : undefined}
								title={formatDayTitle(d)}
							>
								{parseISODate(d).getUTCDate()}
							</DayHead>
						))}
					</HeaderRow>

					{/* Строки людей */}
					{overlaps.map(({ member, periods }) => (
						<Row key={member.id}>
							<MemberCell title={member.fullName}>
								<Avatar
									alt={member.fullName}
									src={member.photoUrl}
									sx={{ width: 28, height: 28 }}
								/>
								<NameBox>
									<Name noWrap>{member.fullName}</Name>
									{member.role && <Role noWrap>{member.role}</Role>}
								</NameBox>
							</MemberCell>

							{/* фоновые ячейки дня */}
							{days.map(d => (
								<DayCell
									key={`${member.id}-${d}`}
									data-holiday={isHoliday(d) ? 'true' : undefined}
									data-weekend={isWeekend(d) ? 'true' : undefined}
								/>
							))}

							{/* бары периодов */}
							{periods.map((p, idx) => {
								const clipped = clipToRange(p.range)
								if (!clipped) return null
								const start = dayIndex.get(clipped.from)
								const end = dayIndex.get(clipped.to)
								if (start == null || end == null) return null

								// сетка: 1-я колонка — «люди», дни начинаются с 2-й.
								const colStart = 2 + start
								const colEnd = 2 + end + 1 // grid-end exclusive
								const label = `${formatDayTitle(clipped.from)} — ${formatDayTitle(clipped.to)}`
								return (
									<Tooltip key={idx} placement="top" title={label} arrow>
										<Bar
											aria-label={label}
											data-status={p.status}
											role="button"
											style={{ gridColumn: `${colStart} / ${colEnd}` }}
											tabIndex={0}
										/>
									</Tooltip>
								)
							})}
						</Row>
					))}
				</Grid>
			</Viewport>

			<Legend>
				<LegendItem>
					<LegendSwatch data-variant="requested" />
					запрошено
				</LegendItem>
				<LegendItem>
					<LegendSwatch data-variant="approved" />
					согласовано
				</LegendItem>
				<LegendItem>
					<LegendSwatch data-variant="rejected" />
					отклонено
				</LegendItem>
				<LegendItem>
					<LegendSwatch data-variant="ooo" />
					OOO/прочее
				</LegendItem>
			</Legend>
		</Root>
	)
}

/* ===========================
   helpers
   =========================== */

function formatDayTitle(d: ISODate) {
	const date = parseISODate(d)
	const weekday = new Intl.DateTimeFormat('ru-RU', {
		weekday: 'short',
		timeZone: 'UTC',
	}).format(date)
	return `${capitalize(weekday)}, ${formatRuShort(toISODate(date))}`
}

function capitalize(s: string) {
	return s ? s.charAt(0).toUpperCase() + s.slice(1) : s
}

/* ===========================
   styled (Emotion)
   =========================== */

const Root = styled('section')`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Title = styled(Typography)`
  font-weight: 600;
`

const Viewport = styled('div')`
  overflow: auto;
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: 12px;
  background: ${({ theme }) => theme.palette.background.paper};
`

const Grid = styled('div')`
  display: grid;
  /* колонки задаём инлайном из props */
  row-gap: 0;
`

const HeaderRow = styled('div')`
  position: sticky;
  top: 0;
  z-index: 2;
  display: contents; /* позволяем детям лечь в grid-колонки родителя */
`

const Corner = styled('div')`
  position: sticky;
  top: 0;
  left: 0;
  z-index: 3;
  background: ${({ theme }) => theme.palette.background.paper};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`

const DayHead = styled('div')`
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  place-items: center;
  height: 36px;
  font-size: 0.85rem;
  background: ${({ theme }) => theme.palette.background.paper};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
  color: ${({ theme }) => theme.palette.text.secondary};

  &[data-weekend='true'] {
    background: ${({ theme }) => alpha(theme.palette.action.hover, 0.35)};
  }
  &[data-holiday='true']::after {
    content: '';
    inline-size: 6px;
    block-size: 6px;
    border-radius: 50%;
    background: ${({ theme }) => theme.palette.warning.main};
    position: absolute;
    top: 6px;
    right: 6px;
  }
`

const Row = styled('div')`
  position: relative;
  display: contents; /* дети попадают в grid-слоты */
`

const MemberCell = styled('div')`
  position: sticky;
  left: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  background: ${({ theme }) => theme.palette.background.paper};
  border-right: 1px solid ${({ theme }) => theme.palette.divider};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
  padding: ${({ theme }) => theme.spacing(0.75, 1)};
  min-height: 40px;
`

const NameBox = styled('div')`
  min-width: 0;
`

const Name = styled(Typography)`
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Role = styled(Typography)`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.palette.text.secondary};
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const DayCell = styled('div')`
  height: 40px;
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
  border-right: 1px solid ${({ theme }) => alpha(theme.palette.divider, 0.6)};
  background: ${({ theme }) => theme.palette.background.paper};

  &[data-weekend='true'] {
    background: ${({ theme }) => alpha(theme.palette.action.hover, 0.35)};
  }
  &[data-holiday='true'] {
    background-image: linear-gradient(
      45deg,
      ${({ theme }) => alpha(theme.palette.warning.main, 0.15)} 25%,
      transparent 25%,
      transparent 50%,
      ${({ theme }) => alpha(theme.palette.warning.main, 0.15)} 50%,
      ${({ theme }) => alpha(theme.palette.warning.main, 0.15)} 75%,
      transparent 75%,
      transparent
    );
    background-size: 8px 8px;
  }
`

const Bar = styled('div')`
  height: 20px;
  align-self: center;
  border-radius: 999px;
  margin-inline: 4px;
  box-shadow: inset 0 0 0 1px ${({ theme }) => alpha('#000', 0.08)};
  transition: box-shadow .15s ease, transform .15s ease;
  cursor: pointer;

  &[data-status='approved']  { background: ${({ theme }) => alpha(theme.palette.success.main, 0.9)}; }
  &[data-status='requested'] { background: ${({ theme }) => alpha(theme.palette.info.main, 0.9)}; }
  &[data-status='rejected']  { background: ${({ theme }) => alpha(theme.palette.error.main, 0.9)}; }
  &[data-status='cancelled'],
  &[data-status='draft']     { background: ${({ theme }) => alpha(theme.palette.text.disabled, 0.4)}; }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.22)};
  }
  &:hover {
    transform: translateY(-1px);
  }
`

const Legend = styled('div')`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.9rem;
  flex-wrap: wrap;
  margin-top: ${({ theme }) => theme.spacing(0.5)};
`

const LegendItem = styled('div')`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`

const LegendSwatch = styled('span')`
  inline-size: 12px;
  block-size: 12px;
  border-radius: 3px;

  &[data-variant='approved']  { background: ${({ theme }) => theme.palette.success.main}; }
  &[data-variant='requested'] { background: ${({ theme }) => theme.palette.info.main}; }
  &[data-variant='rejected']  { background: ${({ theme }) => theme.palette.error.main}; }
  &[data-variant='ooo']       { background: ${({ theme }) => theme.palette.text.disabled}; }
`
