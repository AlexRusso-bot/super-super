import styled from '@emotion/styled'
import { Box, Stack, Typography } from '@mui/material'

import { Chip } from '@common'

import { EmptyState } from './EmptyState'

export interface ProfileWidgetProps {
	interests?: string[]
}

export const Interests = ({ interests }: ProfileWidgetProps) => (
	<Container>
		<Typography color="text.secondary" variant="text_md_regular">
			Интересы
		</Typography>
		{(interests?.length ?? 0) > 0 ? (
			<Stack direction="row" flexWrap="wrap" gap={0.5}>
				{interests?.map(tag => (
					<Chip key={tag} color="primary" label={tag} />
				))}
			</Stack>
		) : (
			<EmptyState label="Нет интересов" />
		)}
	</Container>
)

const Container = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
`
