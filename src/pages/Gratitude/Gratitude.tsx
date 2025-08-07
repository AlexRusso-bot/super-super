import { memo } from 'react'

export const Gratitude = memo(() => {
	console.log('Gratitude')

	return <div>Gratitude</div>
})

Gratitude.displayName = 'Gratitude'
