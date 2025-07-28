import { memo } from 'react'
import { Box } from '@mui/material'

export const AccessDenied = memo(() => (
	<Box data-testid="Access-Denied">
		К сожалению, у вас недостаточно прав для доступа к данной странице
	</Box>
))

AccessDenied.displayName = 'AccessDenied'
