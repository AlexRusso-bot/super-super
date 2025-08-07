import { memo } from 'react'

export const Profile = memo(() => {
	console.log('profile')

	return <div>Profile</div>
})

Profile.displayName = 'Profile'
