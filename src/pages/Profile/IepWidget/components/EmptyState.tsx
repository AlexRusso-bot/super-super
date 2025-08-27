import { Box, Typography } from '@mui/material'

import type * as React from 'react'

export const EmptyState: React.FC<{ label: string }> = ({ label }) => (
	<Box sx={{ color: 'text.secondary' }}>
		<Typography variant="body2">{label}</Typography>
	</Box>
)
