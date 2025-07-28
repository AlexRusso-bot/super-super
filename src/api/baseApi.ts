import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { PATHS } from './paths'

export const baseApi = createApi({
	baseQuery: fetchBaseQuery({ baseUrl: PATHS.ROOT }),
	endpoints: () => ({}),
})
