import styled from '@emotion/styled'
import { Stack, Typography } from '@mui/material'

import type { TypographyProps } from '@mui/material'

const StyledHeading = styled(Typography)`
	margin: 32px 0 16px;
`

export const SectionHeading = ({ children, ...props }: TypographyProps) => (
	<StyledHeading color="primary" component="div" variant="text_xl_bold" {...props}>
		<Stack alignItems="center" direction="row" spacing={1}>
			{children}
		</Stack>
	</StyledHeading>
)
