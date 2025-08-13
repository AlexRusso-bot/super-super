// src/widgets/vacation/utils/formatting.ts
import {
	compareISO,
	endOfMonth,
	formatRuShort,
	parseISODate,
	rangeLength,
	startOfMonth,
	toISODate,
} from './date'

import type {
	ISODate,
	ISODateTime,
	DateRange,
	PtoStatus,
	PtoType,
	RecommendationReason,
} from '../model/types'

/** Метки типов отпуска */
export function labelPtoType(t: PtoType): string {
	switch (t) {
		case 'paid': {
			return 'Оплачиваемый отпуск'
		}
		case 'unpaid': {
			return 'Отпуск без оплаты'
		}
		case 'sick': {
			return 'Больничный'
		}
		case 'dayoff': {
			return 'Отгул'
		}
		default: {
			return String(t)
		}
	}
}

/** Метки статусов заявки */
export function labelPtoStatus(s: PtoStatus): string {
	switch (s) {
		case 'draft': {
			return 'Черновик'
		}
		case 'requested': {
			return 'Запрошено'
		}
		case 'approved': {
			return 'Одобрено'
		}
		case 'rejected': {
			return 'Отклонено'
		}
		case 'cancelled': {
			return 'Отменено'
		}
		default: {
			return String(s)
		}
	}
}

/**
 * Цвет Chip для статуса (совместимо с MUI Chip color)
 * draft/cancelled → default, requested → info, approved → success, rejected → error
 */
export function chipColorForStatus(
	s: PtoStatus
): 'default' | 'info' | 'success' | 'error' {
	switch (s) {
		case 'requested': {
			return 'info'
		}
		case 'approved': {
			return 'success'
		}
		case 'rejected': {
			return 'error'
		}
		case 'draft':
		case 'cancelled':
		default: {
			return 'default'
		}
	}
}

/** Короткая метка причины рекомендации */
export function labelRecommendationReason(r: RecommendationReason): string {
	switch (r) {
		case 'low_capacity': {
			return 'Низкая загрузка команды'
		}
		case 'long_weekend': {
			return 'Длинные выходные'
		}
		case 'no_overlap': {
			return 'Без пересечений'
		}
		default: {
			return String(r)
		}
	}
}

/** Формат одной ISO-даты: "18 сентября" или "18 сент." (short) с опцией года */
export function formatDateRu(
	day: ISODate,
	{ short = false, withYear = false }: { short?: boolean; withYear?: boolean } = {}
): string {
	const d = parseISODate(day)
	const now = new Date()
	const sameYear = d.getUTCFullYear() === now.getUTCFullYear()
	const opts: Intl.DateTimeFormatOptions = {
		day: '2-digit',
		month: short ? 'short' : 'long',
		timeZone: 'UTC',
		...(withYear || !sameYear ? { year: 'numeric' } : {}),
	}
	return new Intl.DateTimeFormat('ru-RU', opts).format(d)
}

/**
 * Формат диапазона дат на русском.
 * Примеры:
 *  - Одна дата: "18 сентября 2025"
 *  - Один месяц/год: "12–18 сентября 2025"
 *  - Один год, разные месяцы: "28 сент — 03 окт 2025"
 *  - Разные годы: "28 дек 2025 — 03 янв 2026"
 */
export function formatRangeRu(from: ISODate, to: ISODate): string {
	if (compareISO(from, to) === 0) {
		return formatDateRu(from, { short: false, withYear: true })
	}

	const f = parseISODate(from)
	const t = parseISODate(to)
	const sameYear = f.getUTCFullYear() === t.getUTCFullYear()
	const sameMonth = from.slice(0, 7) === to.slice(0, 7)

	if (sameYear && sameMonth) {
		const fmtStart = new Intl.DateTimeFormat('ru-RU', {
			day: '2-digit',
			timeZone: 'UTC',
		}).format(f)
		const fmtEnd = new Intl.DateTimeFormat('ru-RU', {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
			timeZone: 'UTC',
		}).format(t)
		return `${fmtStart}–${fmtEnd}`
	}

	if (sameYear) {
		const df = new Intl.DateTimeFormat('ru-RU', {
			day: '2-digit',
			month: 'short',
			timeZone: 'UTC',
		}).format(f)
		const dt = new Intl.DateTimeFormat('ru-RU', {
			day: '2-digit',
			month: 'short',
			year: 'numeric',
			timeZone: 'UTC',
		}).format(t)
		return `${df} — ${dt}`
	}

	// разные годы
	const df = new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(f)
	const dt = new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(t)
	return `${df} — ${dt}`
}

/** Короткий формат диапазона (оба конца короткие, год добавляем только если разные годы) */
export function formatRangeShortRu(from: ISODate, to: ISODate): string {
	if (compareISO(from, to) === 0) return formatDateRu(from, { short: true, withYear: false })

	const f = parseISODate(from)
	const t = parseISODate(to)
	const sameYear = f.getUTCFullYear() === t.getUTCFullYear()

	const df = new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: 'short',
		...(sameYear ? {} : { year: 'numeric' }),
		timeZone: 'UTC',
	}).format(f)
	const dt = new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(t)

	return `${df} — ${dt}`
}

/** Формат ISODateTime → "18 сентября 2025, 14:30" (UTC) */
export function formatDateTimeRu(dt: ISODateTime): string {
	const d = new Date(dt)
	return new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZone: 'UTC',
	}).format(d)
}

/** Склонение "день/дня/дней" */
export function pluralDays(n: number): string {
	const mod10 = n % 10
	const mod100 = n % 100
	if (mod10 === 1 && mod100 !== 11) return `${n} день`
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} дня`
	return `${n} дней`
}

/** Строка вида "12–18 сентября 2025 • 7 дней" */
export function formatRangeWithDays(range: DateRange): string {
	return `${formatRangeRu(range.from, range.to)} • ${pluralDays(rangeLength(range))}`
}

/**
 * Вспомогательно: «в этом месяце» возвращает пересечение диапазона с месяцем.
 * Удобно для подписи к событиям/легенде в календаре.
 * Пример: "01–05" если оба конца в текущем месяце, или "…–05" / "27–…" если край за пределами.
 */
export function formatRangeWithinMonth(range: DateRange, monthAnyDay: ISODate): string {
	const monthStart = startOfMonth(monthAnyDay)
	const monthEnd = endOfMonth(monthAnyDay)

	const fromClamped = compareISO(range.from, monthStart) < 0 ? monthStart : range.from
	const toClamped = compareISO(range.to, monthEnd) > 0 ? monthEnd : range.to

	// если вообще не пересекается
	if (compareISO(toClamped, monthStart) < 0 || compareISO(fromClamped, monthEnd) > 0) {
		return ''
	}

	const leftOpen = compareISO(range.from, monthStart) < 0
	const rightOpen = compareISO(range.to, monthEnd) > 0

	const d1 = parseISODate(fromClamped)
	const d2 = parseISODate(toClamped)

	const fmtDay = (d: Date) =>
		new Intl.DateTimeFormat('ru-RU', { day: '2-digit', timeZone: 'UTC' }).format(d)

	const left = leftOpen ? '…' : fmtDay(d1)
	const right = rightOpen ? '…' : fmtDay(d2)

	return `${left}–${right}`
}

/** Человеко-читаемый ярлык дня (исп. в tooltip): "Пн, 18 сент." */
export function formatDayLabel(day: ISODate): string {
	const d = parseISODate(day)
	const weekday = new Intl.DateTimeFormat('ru-RU', {
		weekday: 'short',
		timeZone: 'UTC',
	}).format(d)
	return `${capitalize(weekday)}, ${formatRuShort(toISODate(d))}`
}

/** Капитализация первой буквы (для коротких будней и т.п.) */
function capitalize(s: string): string {
	if (!s) return s
	return s.charAt(0).toUpperCase() + s.slice(1)
}
