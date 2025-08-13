// src/widgets/vacation/model/types.ts

/**
 * Базовые типы модели для виджета «Отпуска и календарь (Kevin)».
 * Чистые типы без зависимостей от UI.
 */

/** ISO-дата (только дата) — 'YYYY-MM-DD' */
export type ISODate = string
/** ISO-дата/время — 'YYYY-MM-DDTHH:mm:ss.sssZ' */
export type ISODateTime = string

/** Диапазон дат (включительно) */
export interface DateRange {
	from: ISODate
	to: ISODate
}

/** Тип отпуска */
export type PtoType = 'paid' | 'unpaid' | 'sick' | 'dayoff'

/** Статус заявки */
export type PtoStatus = 'draft' | 'requested' | 'approved' | 'rejected' | 'cancelled'

/** Статус согласующего */
export type ApproverStatus = 'pending' | 'approved' | 'rejected'

/** Согласующий (ступень согласования) */
export interface Approver {
	id: string
	name: string
	role?: string
	status: ApproverStatus
	/** Когда был проставлен статус (ISO) */
	at?: ISODateTime
}

/** Баланс отпуска пользователя */
export interface PtoBalance {
	/** Доступно дней на период учёта (например, год) */
	total: number
	/** Уже использовано дней */
	used: number
	/** Перенос с прошлого периода (если есть) */
	carryOver?: number
	/** Дата актуальности баланса (ISO) */
	asOf: ISODate
}

/** Заявка на отпуск */
export interface PtoRequest {
	id: string
	type: PtoType
	/** Диапазон запрашиваемых дат */
	range: DateRange
	status: PtoStatus
	/** Создано / обновлено */
	createdAt: ISODateTime
	updatedAt?: ISODateTime
	/** Согласующие по порядку */
	approvers: Approver[]
	/** Комментарий сотрудника */
	comment?: string
	/** ID замещающего (если требуется политикой) */
	replacementId?: string
	/** Включить авто-статус OOO в календарях/мессенджерах */
	autoOoo?: boolean
}

/** Причина рекомендации дат отпуска */
export type RecommendationReason = 'low_capacity' | 'long_weekend' | 'no_overlap'

/** Рекомендованный период отпуска */
export type Recommendation = DateRange & {
	reason: RecommendationReason
	/** Оценка пригодности (0..1) для ранжирования, опционально */
	score?: number
}

/** Дневная «вместимость» команды: сколько людей доступно */
export interface TeamBusy {
	/** День (ISO) */
	date: ISODate
	/** Доступно людей в этот день */
	available: number
	/** Всего людей в команде */
	total: number
}

/** Праздничный/нерабочий день (ISO) */
export type Holiday = ISODate

/** Компактная информация о человеке (для замещения/аватаров) */
export interface MemberCompact {
	id: string
	fullName: string
	photoUrl?: string
}

/** Драфт для создания новой PTO-заявки */
export interface CreatePtoDraft {
	type: PtoType
	range: DateRange
	comment?: string
	replacementId?: string
	autoOoo?: boolean
}

/** Набор данных, который может загрузить контейнер/хук */
export interface VacationDataBundle {
	balance?: PtoBalance
	requests?: PtoRequest[]
	recommendations?: Recommendation[]
	teamBusy?: TeamBusy[]
	holidays?: Holiday[]
}
