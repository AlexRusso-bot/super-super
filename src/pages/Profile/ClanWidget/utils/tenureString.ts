import { plural } from './plural'

/**
 * Возвращает человекочитаемый стаж по дате начала: "3 года 2 месяца".
 * Правила:
 * - < 1 месяца → "менее месяца"
 * - будущее или невалидная дата → ""
 */
export const tenureString = (startISO?: string | number | Date): string => {
	if (!startISO) return ''

	const start = new Date(startISO)
	if (Number.isNaN(start.getTime())) return ''

	const now = new Date()

	// Разница в месяцах в UTC (устраняем влияние локального TZ/DST)
	let months =
		(now.getUTCFullYear() - start.getUTCFullYear()) * 12 + (now.getUTCMonth() - start.getUTCMonth())

	// Если "сегодняшний" день месяца меньше стартового — минус один месяц
	if (now.getUTCDate() < start.getUTCDate()) months -= 1

	// Будущая дата
	if (months < 0) return ''

	// Меньше месяца с момента начала
	if (months === 0) return 'менее месяца'

	const years = Math.floor(months / 12)
	const remMonths = months % 12

	const parts: string[] = []
	if (years > 0) parts.push(plural(years, 'год', 'года', 'лет'))
	if (remMonths > 0) parts.push(plural(remMonths, 'месяц', 'месяца', 'месяцев'))

	return parts.join(' ')
}
