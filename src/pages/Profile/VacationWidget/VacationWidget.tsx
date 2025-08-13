// src/widgets/vacation/VacationWidget.tsx
import * as React from 'react'
import styled from '@emotion/styled'
import { Box, Button, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

import { BalanceCard, CalendarMonth, RequestForm, RequestsList, Recommendations } from './components'
import {
	balanceFixture,
	requestsFixture,
	recommendationsFixture,
	holidaysFixture,
} from './fixtures'
import {
	toISODate,
	startOfMonth,
	compareISO,
	addDays,
} from './utils/date'
import {
	formatRangeRu,
} from './utils/formatting'

import type {
	ISODate,
	PtoBalance,
	PtoRequest,
	Recommendation,
	CreatePtoDraft,
	DateRange,
	PtoStatus,
} from './model/types'

// Заглушки (можете убрать при интеграции с API)

export interface VacationWidgetProps {
	canRequest?: boolean

	initialBalance?: PtoBalance
	initialRequests?: PtoRequest[]
	recommendations?: Recommendation[]
	holidays?: ISODate[]

	onCreate?: (draft: CreatePtoDraft) => Promise<void> | void
	onCancel?: (id: string) => Promise<void> | void
	onNavigate?: (target: 'calendar' | 'requests' | 'approvals') => void
}

const todayISO = (): ISODate => toISODate(new Date())

export const VacationWidget: React.FC<VacationWidgetProps> = ({
																												 canRequest = true,

																												 initialBalance = balanceFixture,
																												 initialRequests = requestsFixture,
																												 recommendations = recommendationsFixture,
																												 holidays = holidaysFixture,

																												 onCreate,
																												 onCancel,
																												 onNavigate,
																											 }) => {
	// Локальное состояние (демо на заглушках)
	const [balance, setBalance] = React.useState<PtoBalance>(initialBalance)
	const [requests, setRequests] = React.useState<PtoRequest[]>(initialRequests)

	// Правый календарь
	const [month, setMonth] = React.useState<ISODate>(startOfMonth(todayISO()))

	// «Связка» Recommendations → RequestForm: сохраняем выбранный период и ремонтируем форму
	const [prefillRange, setPrefillRange] = React.useState<DateRange | null>(null)
	const [formKey, setFormKey] = React.useState(0)

	const highlights = React.useMemo(
		() =>
			requests.map(r => ({ range: r.range, status: mapToCalendarStatus(r.status) })),
		[requests]
	)

	// Блокируем прошлые дни
	const isDisabledDay = (d: ISODate) => compareISO(d, todayISO()) < 0

	// Создание заявки из формы (демо-логика)
	const handleCreate = async (draft: CreatePtoDraft) => {
		// внешний обработчик, если передан
		await onCreate?.(draft)

		// демо: добавим в локальный список
		const newReq: PtoRequest = {
			id: `req-${Date.now()}`,
			type: draft.type,
			range: draft.range,
			status: 'requested',
			createdAt: new Date().toISOString(),
			approvers: [],
			comment: draft.comment,
			replacementId: draft.replacementId,
			autoOoo: draft.autoOoo,
		}
		setRequests(prev => [newReq, ...prev])

		// демо: уменьшим «остаток» в балансе (на 1 день = 1 календарный день)
		const days = diffInclusive(draft.range)
		setBalance(prev => {
			const used = Math.min(prev.total, Math.max(0, prev.used + days))
			return { ...prev, used }
		})
	}

	const handleCancel = async (id: string) => {
		await onCancel?.(id)
		setRequests(prev => prev.map(r => (r.id === id ? { ...r, status: 'cancelled' } : r)))
	}

	const applyRecommendation = (range: DateRange) => {
		setPrefillRange(range)
		setFormKey(k => k + 1) // ремонтируем форму с новым initialRange
	}

	return (
		<Root aria-label="Отпуска и календарь" role="region">
			<Header>
				<Title variant="h6">Отпуска и календарь</Title>
				<HeaderActions>
					{canRequest && (
						<PrimaryButton
							variant="contained"
							onClick={() => {
								// быстрый prefill: сегодня +3 дня
								const quick: DateRange = { from: addDays(todayISO(), 10), to: addDays(todayISO(), 14) }
								setPrefillRange(quick)
								setFormKey(k => k + 1)
							}}
						>
							Запросить отпуск
						</PrimaryButton>
					)}
				</HeaderActions>
			</Header>

			<Grid>
				{/* Левая колонка */}
				<Col>
					<BalanceCard balance={balance} />

					<Card>
						<CardHeader>
							<CardTitle>Форма заявки</CardTitle>
						</CardHeader>
						<CardBody>
							<RequestForm
								key={formKey}
								disabledDay={isDisabledDay}
								holidays={holidays}
								initialRange={prefillRange}
								onCancel={() => setPrefillRange(null)}
								onSubmit={handleCreate}
							/>
						</CardBody>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Рекомендации</CardTitle>
						</CardHeader>
						<CardBody>
							<Recommendations
								limit={5}
								recommendations={recommendations}
								handleApply={applyRecommendation}
								onExplain={rec => alert(`Причина: ${rec.reason}\nПериод: ${formatRangeRu(rec.from, rec.to)}`)}
							/>
						</CardBody>
					</Card>
				</Col>

				{/* Правая колонка */}
				<Col>
					<Card>
						<CardHeader>
							<CardTitle>Календарь</CardTitle>
							<LinkLike onClick={() => onNavigate?.('calendar')}>Открыть</LinkLike>
						</CardHeader>
						<CardBody>
							<CalendarMonth
								disabled={isDisabledDay}
								highlights={highlights}
								holidays={holidays}
								month={month}
								handleMonthChange={setMonth}
							/>
							<Legend>
								<LegendDot data-variant="requested" /> запрошено
								<LegendDot data-variant="approved" /> согласовано
								<LegendDot data-variant="ooo" /> прочее
							</Legend>
						</CardBody>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Мои заявки</CardTitle>
							<LinkLike onClick={() => onNavigate?.('requests')}>Все</LinkLike>
						</CardHeader>
						<CardBody>
							<RequestsList
								limit={5}
								requests={requests}
								onCancel={handleCancel}
								onDownload={id => console.log('download', id)}
								onOpen={id => console.log('open', id)}
							/>
						</CardBody>
					</Card>
				</Col>
			</Grid>
		</Root>
	)
}

/* ===========================
   helpers
   =========================== */

function diffInclusive(range: DateRange): number {
	const a = new Date(`${range.from}T00:00:00Z`).getTime()
	const b = new Date(`${range.to}T00:00:00Z`).getTime()
	const dayMs = 24 * 60 * 60 * 1000
	return Math.round((b - a) / dayMs) + 1
}

/** Для календ. подсветки статусы сведём к requested/approved/прочее */
function mapToCalendarStatus(s: PtoStatus): PtoStatus | 'ooo' {
	if (s === 'approved') return 'approved'
	if (s === 'requested') return 'requested'
	if (s === 'rejected') return 'rejected'
	if (s === 'cancelled' || s === 'draft') return 'ooo'
	return 'ooo'
}

/* ===========================
   styled (Emotion)
   =========================== */

const Root = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: 16px;
  background: ${({ theme }) => theme.palette.background.paper};
  border: 1px solid ${({ theme }) => theme.palette.divider};
`

const Header = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(2)};
`

const Title = styled(Typography)`
  line-height: 1.2;
`

const HeaderActions = styled('div')`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
`

const PrimaryButton = styled(Button)`
  border-radius: 999px;
  text-transform: none;
  padding: ${({ theme }) => theme.spacing(0.75, 1.5)};

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.25)};
  }
`

const Grid = styled('div')`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(2)};
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`

const Col = styled('div')`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`

const Card = styled('section')`
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: 16px;
  background: ${({ theme }) => theme.palette.background.paper};
  overflow: hidden;
`

const CardHeader = styled('header')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing(1.25, 1.5)};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`

const CardTitle = styled(Typography)`
  font-weight: 600;
`

const LinkLike = styled('button')`
  appearance: none;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.palette.primary.main};
  cursor: pointer;
  padding: 0;
  font: inherit;

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
    border-radius: 6px;
  }
`

const CardBody = styled('div')`
  padding: ${({ theme }) => theme.spacing(1.5)};
`

const Legend = styled('div')`
  display: inline-grid;
  grid-template-columns: auto auto auto;
  gap: ${({ theme }) => theme.spacing(1)};
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing(1)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.9rem;
`

const LegendDot = styled('span')`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  &[data-variant='requested'] { background: ${({ theme }) => theme.palette.info.main}; }
  &[data-variant='approved']  { background: ${({ theme }) => theme.palette.success.main}; }
  &[data-variant='ooo']       { background: ${({ theme }) => theme.palette.text.disabled}; }
`
