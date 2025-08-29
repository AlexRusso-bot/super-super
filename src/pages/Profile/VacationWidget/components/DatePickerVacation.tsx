import { useState } from 'react'
import DatePicker, { registerLocale } from 'react-datepicker'
import { ru } from 'date-fns/locale'

import 'react-datepicker/dist/react-datepicker.css'
import './index.css'

registerLocale('ru', ru)

export const DatePickerVacation = () => {
	const [startDate, setStartDate] = useState<Date | null>(null)
	const [endDate, setEndDate] = useState<Date | null>(null)
	const onChange = (dates: [Date | null, Date | null]) => {
		const [start, end] = dates
		setStartDate(start)
		setEndDate(end)
	}
	return (
		<DatePicker
			endDate={endDate}
			locale="ru"
			minDate={new Date()}
			selected={startDate}
			startDate={startDate}
			inline
			selectsRange
			onChange={date => onChange(date)}
		/>
	)
}
