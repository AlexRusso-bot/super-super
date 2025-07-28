import { withPathParams } from '@utils'

import { baseApi } from './baseApi'
import { PATHS } from './paths'

import type { GetPostsResponseDTO, GetPostByIdResponseDTO } from '@models'

export const postsApiSlice = baseApi.enhanceEndpoints({ addTagTypes: ['Posts'] }).injectEndpoints({
	endpoints: builder => ({
		getPosts: builder.query<GetPostsResponseDTO, null>({
			query: () => ({
				url: `${PATHS.POSTS.ROOT}/posts`,
				method: 'GET',
			}),
			providesTags: ['Posts'],
		}),
		getPostById: builder.query<GetPostByIdResponseDTO, string>({
			query: postId => ({
				url: withPathParams(PATHS.POSTS.BY_ID, { postId }),
				method: 'GET',
			}),
			providesTags: ['Posts'],
		}),
	}),
})

export const { useGetPostsQuery } = postsApiSlice
