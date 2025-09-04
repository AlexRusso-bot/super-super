export function getVacationLabel(count: number): string {
	const mod10 = count % 10
	const mod100 = count % 100

	if (count === 0) return 'нет отпусков'

	if (mod10 === 1 && mod100 !== 11) {
		return `${count} отпуск`
	}
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
		return `${count} отпуска`
	}
	return `${count} отпусков`
}
