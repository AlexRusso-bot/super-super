import styled from '@emotion/styled'
import { Box, Stack, Typography } from '@mui/material'

import { Chip } from '@common'

import { EmptyState } from './EmptyState'

import type { Language } from '../model'

interface Props {
	languages?: Language[]
}

export const Languages = ({ languages }: Props) => (
	<Container>
		<Typography color="text.secondary" variant="text_md_regular">
			Языки
		</Typography>
		{(languages?.length ?? 0) > 0 ? (
			<Stack direction="row" flexWrap="wrap" gap={0.5}>
				{languages?.map(l => (
					<Chip
						key={`${l.code}-${l.level}`}
						color="primary"
						label={`${l.code.toUpperCase()} ${l.level}`}
					/>
				))}
			</Stack>
		) : (
			<EmptyState label="Языки не указаны" />
		)}
	</Container>
)

const Container = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
`
