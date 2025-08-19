export const getStatusColor = (status: string) => {
	if (status === 'Выполнена') {
		return 'success'
	}
	if (status === 'Открыта') {
		return 'default'
	}
	if (status === 'В работе') {
		return 'info'
	}
	return 'error'
}