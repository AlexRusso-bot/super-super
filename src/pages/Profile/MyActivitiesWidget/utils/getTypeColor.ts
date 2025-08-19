export const getTypeColor = (type: string) => {
	if (type === 'Опрос') {
		return 'info'
	}
	if (type === 'Обратная связь') {
		return 'warning'
	}
	return 'error'
}
