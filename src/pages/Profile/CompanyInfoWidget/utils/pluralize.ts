export const getYearsLabel = (years: number) => {
	const lastDigit = years % 10
	const lastTwoDigits = years % 100

	const str = String(years)

	if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${str} лет`
	if (lastDigit === 1) return `${str} год`
	if (lastDigit >= 2 && lastDigit <= 4) return `${str} года`
	return `${str} лет`
}

export const getPeopleLabel = (count: number) => {
	const lastTwoDigits = count % 100
	const lastDigit = count % 10

	const str = String(count)

	if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${str} человек`
	if (lastDigit === 1) return `${str} человек`
	if (lastDigit >= 2 && lastDigit <= 4) return `${str} человека`
	return `${str} человек`
}
