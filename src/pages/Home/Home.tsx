import { memo } from 'react'

export const Home = memo(() => {
	console.log('Home')

	return <div>Home</div>
})

Home.displayName = 'Home'
