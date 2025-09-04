/** ISO-дата (только дата) — 'YYYY-MM-DD' */
export type ISODate = string

/** Баланс отпуска пользователя */
export interface PtoBalance {
	/** Доступно дней на период учёта (например, год) */
	total: number
	/** Уже использовано дней */
	used: number
	/** Перенос с прошлого периода (если есть) */
	carryOver?: number
	/** Дата актуальности баланса (ISO) */
	asOf: string
}
