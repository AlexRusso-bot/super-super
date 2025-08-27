export const formatDate = (iso?: Date) => {
	if (!iso) return ''
	return new Intl.DateTimeFormat('ru-RU', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}).format(new Date(iso))
}
