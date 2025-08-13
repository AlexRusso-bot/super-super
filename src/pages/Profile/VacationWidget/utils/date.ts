// src/widgets/vacation/utils/date.ts
import type { ISODate, DateRange } from '../model/types'

/** Регулярка для YYYY-MM-DD */
const ISO_RE = /^\d{4}-\d{2}-\d{2}$/

/** Проверка строки формата YYYY-MM-DD и существования даты */
export function isValidISODate(value: string): value is ISODate {
	if (!ISO_RE.test(value)) return false
	const d = parseISODate(value)
	// нормализуем обратно и сверяем
	return toISODate(d) === value
}

/** Парсинг ISODate (YYYY-MM-DD) в UTC Date (00:00:00Z) */
export function parseISODate(value: ISODate): Date {
	// Всегда UTC, чтобы исключить локальные TZ
	return new Date(`${value}T00:00:00Z`)
}

/** Преобразование Date -> ISODate (YYYY-MM-DD) в UTC */
export function toISODate(date: Date): ISODate {
	return new Date(Date.UTC(
		date.getUTCFullYear(),
		date.getUTCMonth(),
		date.getUTCDate()
	)).toISOString().slice(0, 10) as ISODate
}

/** Сравнение ISO дат: -1 / 0 / 1 */
export function compareISO(a: ISODate, b: ISODate): -1 | 0 | 1 {
	if (a === b) return 0
	return a < b ? -1 : 1
}

/** Добавить n дней к ISO дате (UTC) */
export function addDays(iso: ISODate, days: number): ISODate {
	const d = parseISODate(iso)
	d.setUTCDate(d.getUTCDate() + days)
	return toISODate(d)
}

/** Разница в днях (to - from), без включения границ */
export function diffDays(from: ISODate, to: ISODate): number {
	const a = parseISODate(from).getTime()
	const b = parseISODate(to).getTime()
	const dayMs = 24 * 60 * 60 * 1000
	return Math.round((b - a) / dayMs)
}

/** Количество дней в диапазоне (включительно) */
export function rangeLength(range: DateRange): number {
	return diffDays(range.from, range.to) + 1
}

/** Нормализовать диапазон (если from > to — поменять местами) */
export function normalizeRange(range: DateRange): DateRange {
	return compareISO(range.from, range.to) <= 0
		? range
		: { from: range.to, to: range.from }
}

/** Проверка, лежит ли дата в диапазоне (включительно) */
export function isBetweenInclusive(day: ISODate, range: DateRange): boolean {
	return compareISO(day, range.from) >= 0 && compareISO(day, range.to) <= 0
}

/** Начало месяца (первое число) */
export function startOfMonth(iso: ISODate): ISODate {
	const d = parseISODate(iso)
	d.setUTCDate(1)
	return toISODate(d)
}

/** Конец месяца (последнее число) */
export function endOfMonth(iso: ISODate): ISODate {
	const d = parseISODate(iso)
	d.setUTCMonth(d.getUTCMonth() + 1, 0) // день 0 следующего месяца = последний день текущего
	return toISODate(d)
}

/** Начало недели (по умолчанию ПН=1) */
export function startOfWeek(iso: ISODate, weekStartsOn: 0 | 1 = 1): ISODate {
	const d = parseISODate(iso)
	const dow = d.getUTCDay() // 0..6 (вс=0)
	const target = weekStartsOn === 1 ? (dow === 0 ? 6 : dow - 1) : dow
	return addDays(toISODate(d), -target)
}

/** Конец недели (по умолчанию ВС) */
export function endOfWeek(iso: ISODate, weekStartsOn: 0 | 1 = 1): ISODate {
	return addDays(startOfWeek(iso, weekStartsOn), 6)
}

/** Сетка месяца 6×7 (42 дня) для календаря: включая хвосты соседних месяцев */
export function buildMonthGrid(monthAnyDay: ISODate, weekStartsOn: 0 | 1 = 1): ISODate[] {
	const first = startOfMonth(monthAnyDay)
	const gridStart = startOfWeek(first, weekStartsOn)
	const days: ISODate[] = []
	for (let i = 0; i < 42; i++) {
		days.push(addDays(gridStart, i))
	}
	return days
}

/** Входит ли ISO дата в указанный месяц (YYYY-MM) исходя из monthAnyDay */
export function isInSameMonth(day: ISODate, monthAnyDay: ISODate): boolean {
	return day.slice(0, 7) === monthAnyDay.slice(0, 7)
}

/** Ограничить диапазон границами месяца (обрезать по началу/концу) */
export function clampRangeToMonth(range: DateRange, monthAnyDay: ISODate): DateRange | null {
	const from = startOfMonth(monthAnyDay)
	const to = endOfMonth(monthAnyDay)
	const lo = compareISO(range.to, from) < 0 ? null : maxISO(range.from, from)
	const hi = compareISO(range.from, to) > 0 ? null : minISO(range.to, to)
	if (!lo || !hi || compareISO(lo, hi) > 0) return null
	return { from: lo, to: hi }
}

export function minISO(a: ISODate, b: ISODate): ISODate {
	return a < b ? a : b
}

export function maxISO(a: ISODate, b: ISODate): ISODate {
	return a > b ? a : b
}

/** Выходной день (СБ/ВС) */
export function isWeekend(day: ISODate): boolean {
	const d = parseISODate(day).getUTCDay()
	return d === 0 || d === 6
}

/** Формат короткой даты "18 сент." в UTC */
export function formatRuShort(day: ISODate): string {
	return new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: 'short',
		timeZone: 'UTC',
	}).format(parseISODate(day))
}

/** Ключ месяца 'YYYY-MM' */
export function monthKey(iso: ISODate): string {
	return iso.slice(0, 7)
}

/** Итератор по дням диапазона (включительно) */
export function* iterateRange(range: DateRange): Generator<ISODate> {
	const r = normalizeRange(range)
	for (let d = r.from; compareISO(d, r.to) <= 0; d = addDays(d, 1)) {
		yield d
	}
}
