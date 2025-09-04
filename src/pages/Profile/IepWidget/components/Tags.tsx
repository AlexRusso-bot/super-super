import { Box, Stack, Typography } from '@mui/material'

import { Chip } from '@common'

import type { ReactNode } from 'react'

interface Props {
	title: string
	items?: ReactNode[]
	emptyLabel: string
}

export const Tags = ({ title, items, emptyLabel }: Props) => (
	<Box>
		<Typography variant="text_md_regular">{title}</Typography>
		{(items?.length ?? 0) > 0 ? (
			<Stack direction="row" flexWrap="wrap" gap={0.5}>
				{items?.map((item, index) => (
					<Chip key={`${item}-${index}`} color="primary" label={item} />
				))}
			</Stack>
		) : (
			<Typography variant="text_md_regular">{emptyLabel}</Typography>
		)}
	</Box>
)
