import { baseApi } from './baseApi'
import { PATHS } from './paths'

import type { PostLoginRequestDTO, PostLoginResponseDTO } from '@models'

export const authApiSlice = baseApi.injectEndpoints({
	endpoints: builder => ({
		login: builder.mutation<PostLoginResponseDTO, PostLoginRequestDTO>({
			query: body => ({
				url: PATHS.AUTH.LOGIN,
				body,
				method: 'POST',
			}),
		}),
		logout: builder.mutation<null, null>({
			query: () => ({
				url: PATHS.AUTH.LOGOUT,
				method: 'POST',
			}),
		}),
	}),
})

export const { useLoginMutation, useLogoutMutation } = authApiSlice
