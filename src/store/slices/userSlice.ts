import { createSlice } from '@reduxjs/toolkit'

import type { Nullable, User } from '@models'
import type { PayloadAction } from '@reduxjs/toolkit'

export const defaultUser: Nullable<User> = {
	login: null,
	email: null,
	fullName: null,
}

const initState = () => {
	const userData = localStorage.getItem('user')
	if (userData) {
		return JSON.parse(userData)
	}
	return defaultUser
}

export const userSlice = createSlice({
	name: 'user',
	initialState: initState(),
	reducers: {
		setUser(_state, action: PayloadAction<User>) {
			localStorage.setItem('user', JSON.stringify(action.payload))
			return action.payload
		},
		resetUser() {
			localStorage.removeItem('user')
			return defaultUser
		},
	},
})

export const { setUser, resetUser } = userSlice.actions
