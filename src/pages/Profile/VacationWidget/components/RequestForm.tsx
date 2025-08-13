// src/widgets/vacation/components/RequestForm.tsx
import * as React from 'react'
import styled from '@emotion/styled'
import {
	Box,
	Button,
	Checkbox,
	FormControl,
	FormControlLabel,
	InputLabel,
	MenuItem,
	Select,
	TextField,
	Typography,
	Chip,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import {
	startOfMonth,
	toISODate,
	compareISO,
} from '../utils/date'
import { formatRangeWithDays, labelPtoType } from '../utils/formatting'

import { CalendarMonth } from './CalendarMonth'

import type {
	ISODate,
	DateRange,
	PtoType,
	CreatePtoDraft,
	MemberCompact,
} from '../model/types'

export interface RequestFormProps {
	/** Стартовый тип отпуска */
	initialType?: PtoType
	/** Стартовый диапазон дат */
	initialRange?: DateRange | null
	/** Предзаполненный комментарий */
	initialComment?: string
	/** Предзаполненный замещающий */
	initialReplacementId?: string
	/** Значение по умолчанию для авто-OOO */
	autoOooDefault?: boolean

	/** Кандидаты на замещение (заглушки) */
	replacements?: MemberCompact[]
	/** Праздники (для календаря) */
	holidays?: ISODate[]
	/** Блокировка дат (например, прошлые даты/«чёрные» периоды) */
	disabledDay?: (day: ISODate) => boolean

	/** Обработчики */
	onSubmit?: (draft: CreatePtoDraft) => Promise<void> | void
	onCancel?: () => void

	/** Прочее */
	busy?: boolean
	weekStartsOn?: 0 | 1
}

type Errors = Partial<Record<'type' | 'range' | 'dates', string>>

const PTO_TYPES: PtoType[] = ['paid', 'unpaid', 'sick', 'dayoff']

const todayISO = (): ISODate => toISODate(new Date())

export const RequestForm: React.FC<RequestFormProps> = ({
																									 initialType = 'paid',
																									 initialRange = null,
																									 initialComment = '',
																									 initialReplacementId,
																									 autoOooDefault = true,
																									 replacements = [],
																									 holidays,
																									 disabledDay,
																									 onSubmit,
																									 onCancel,
																									 busy,
																									 weekStartsOn = 1,
																								 }) => {
	const [ptype, setPtype] = React.useState<PtoType>(initialType)
	const [range, setRange] = React.useState<DateRange | null>(initialRange)
	const [comment, setComment] = React.useState(initialComment)
	const [replacementId, setReplacementId] = React.useState<string | undefined>(
		initialReplacementId
	)
	const [autoOoo, setAutoOoo] = React.useState<boolean>(autoOooDefault)
	const startMonth = React.useMemo<ISODate>(
		() => startOfMonth(range?.from ?? todayISO()),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[]
	)
	const [month, setMonth] = React.useState<ISODate>(startMonth)
	const [errors, setErrors] = React.useState<Errors>({})

	const isPast = (d: ISODate) => compareISO(d, todayISO()) < 0
	const isDisabled = (d: ISODate) => (disabledDay ? disabledDay(d) : false) || isPast(d)

	const validate = (): Errors => {
		const e: Errors = {}
		if (!ptype) e.type = 'Выберите тип отпуска'
		if (range) {
			if (compareISO(range.from, range.to) > 0) e.dates = 'Дата начала позже даты окончания'
			if (isPast(range.from)) e.dates = 'Нельзя выбирать прошедшие даты'
		} else {
			e.range = 'Выберите даты'
		}
		return e
	}

	const handleSubmit = async (ev: React.FormEvent) => {
		ev.preventDefault()
		const e = validate()
		setErrors(e)
		if (Object.keys(e).length > 0) return

		const draft: CreatePtoDraft = {
			type: ptype,
			range: range as DateRange,
			comment: comment?.trim() || undefined,
			replacementId: replacementId || undefined,
			autoOoo,
		}
		await onSubmit?.(draft)
	}

	return (
		<Form aria-label="Форма заявки на отпуск" role="form" onSubmit={handleSubmit}>
			<Row>
				<Field>
					<InputLabel htmlFor="pto-type" shrink>Тип отпуска</InputLabel>
					<SelectStyled
						disabled={busy}
						id="pto-type"
						value={ptype}
						displayEmpty
						onChange={e => setPtype(e.target.value as PtoType)}
					>
						{PTO_TYPES.map(t => (
							<MenuItem key={t} value={t}>
								{labelPtoType(t)}
							</MenuItem>
						))}
					</SelectStyled>
					{errors.type && <ErrorText>{errors.type}</ErrorText>}
				</Field>

				<Field>
					<InputLabel htmlFor="replacement" shrink>Замещающий</InputLabel>
					<SelectStyled
						disabled={busy}
						id="replacement"
						renderValue={val => {
							if (!val) return 'Не выбран'
							const m = replacements.find(x => x.id === val)
							return m?.fullName ?? 'Не выбран'
						}}
						value={replacementId ?? ''}
						displayEmpty
						onChange={e => setReplacementId((e.target.value as string) || undefined)}
					>
						<MenuItem value="">Не выбран</MenuItem>
						{replacements.map(m => (
							<MenuItem key={m.id} value={m.id}>
								{m.fullName}
							</MenuItem>
						))}
					</SelectStyled>
				</Field>
			</Row>

			<CalendarBlock>
				<BlockHead>
					<Typography variant="subtitle2">Выберите даты</Typography>
					{range && (
						<Chip
							color="default"
							label={formatRangeWithDays(range)}
							size="small"
							variant="outlined"
						/>
					)}
				</BlockHead>

				<CalendarMonth
					disabled={isDisabled}
					holidays={holidays}
					month={month}
					selected={range ?? undefined}
					weekStartsOn={weekStartsOn}
					onChange={r => setRange(r)}
					onMonthChange={m => setMonth(m)}
				/>

				{(errors.range || errors.dates) && (
					<ErrorText data-block="calendar">{errors.range ?? errors.dates}</ErrorText>
				)}
			</CalendarBlock>

			<Field>
				<InputLabel htmlFor="comment" shrink>Комментарий</InputLabel>
				<TextFieldStyled
					disabled={busy}
					id="comment"
					minRows={3}
					placeholder="Например: релиз закрыт, беру отпуск после ретро"
					value={comment}
					multiline
					onChange={e => setComment(e.target.value)}
				/>
			</Field>

			<FlagsRow>
				<FormControlLabel
					control={
						<Checkbox
							checked={autoOoo}
							disabled={busy}
							onChange={e => setAutoOoo(e.target.checked)}
						/>
					}
					label="Включить авто-OOO в календарях/мессенджерах"
				/>
			</FlagsRow>

			<Actions>
				<Button disabled={busy} type="button" onClick={onCancel}>
					Отмена
				</Button>
				<PrimaryButton disabled={busy} type="submit" variant="contained">
					Отправить на согласование
				</PrimaryButton>
			</Actions>
		</Form>
	)
}

/* ===========================
   styled (Emotion)
   =========================== */

const Form = styled('form')`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1.5)};
`

const Row = styled('div')`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(1)};
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const Field = styled(FormControl)`
  width: 100%;
  gap: 4px;

  .MuiInputLabel-root {
    transform: none !important;
    position: static !important;
    margin-bottom: 4px;
    color: ${({ theme }) => theme.palette.text.secondary};
    font-size: 0.9rem;
  }
`

const SelectStyled = styled(Select)`
  border-radius: 12px;

  .MuiSelect-select {
    padding: 10px 12px;
  }

  fieldset {
    border-radius: 12px;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.22)};
  }
`

const TextFieldStyled = styled(TextField)`
  & .MuiOutlinedInput-root {
    border-radius: 12px;

    & .MuiOutlinedInput-input {
      padding: 10px 12px;
    }

    &:focus-within {
      box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.22)};
    }
  }
`

const CalendarBlock = styled(Box)`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
`

const BlockHead = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  flex-wrap: wrap;
`

const FlagsRow = styled('div')`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`

const Actions = styled('div')`
  display: flex;
  align-items: center;
  justify-content: flex-end;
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

const ErrorText = styled(Typography)`
  color: ${({ theme }) => theme.palette.error.main};
  font-size: 0.85rem;

  &[data-block='calendar'] {
    margin-top: -4px;
  }
`
