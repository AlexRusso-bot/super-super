import { memo } from 'react'
import styled from '@emotion/styled'
import { useLingui } from '@lingui/react'
import { Trans } from '@lingui/react/macro'
import { Box, List, ListItemButton, ListItemText, Typography } from '@mui/material'

import type { Section } from './PageTemplate'

interface Props {
	sections: Section[]
}

export const Toc = memo(({ sections }: Props) => {
	useLingui()

	return (
		<Wrapper>
			<TocTitle color="primary" variant="text_xl_bold">
				<Trans>Contents</Trans>
			</TocTitle>
			<List dense disablePadding>
				{sections.map(section => (
					<ListItemButton
						key={section.id}
						component="a"
						href={`#${section.id}`}
						sx={{ py: 0.5, px: 1 }}
					>
						<ListItemText
							primary={section.label}
							primaryTypographyProps={{
								variant: 'text_sm_bold',
								color: 'primary.main',
								sx: {
									whiteSpace: 'nowrap',
								},
							}}
						/>
					</ListItemButton>
				))}
			</List>
		</Wrapper>
	)
})

Toc.displayName = 'Toc'

const TocTitle = styled(Typography)`
	margin-bottom: 8px;
`

const Wrapper = styled(Box)`
	margin-bottom: 8px;
	height: 100%;
`
