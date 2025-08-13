export const formatDate = (iso?: string) => {
	if (!iso) return ''
	try {
		return new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'long' }).format(
			new Date(iso)
		)
	} catch {
		return iso || ''
	}
}