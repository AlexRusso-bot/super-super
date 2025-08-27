export const getTypeColor = (type: string) => {
	if (type === 'опрос') {
		return '#744abd'
	}
	if (type === 'обратная связь') {
		return '#ffb300'
	}
	if (type === 'timesheet') {
		return '#ffe22e'
	}
	return '#ffe22e'
}
