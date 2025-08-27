import { Box, Stack } from '@mui/material'

import type * as React from 'react'

export const SkillDots: React.FC<{ level?: number }> = ({ level = 0 }) => (
	<Stack
		alignItems="center"
		aria-label={`уровень: ${level} из 5`}
		direction="row"
		spacing={0.5}
		sx={{ ml: 1 }}
	>
		{Array.from({ length: 5 }).map((_, i) => (
			<Box
				key={i}
				sx={{
					width: 6,
					height: 6,
					borderRadius: '50%',
					bgcolor: i < level ? 'success.main' : 'secondary.main',
				}}
			/>
		))}
	</Stack>
)
