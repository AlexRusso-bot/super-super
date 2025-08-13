import styled from '@emotion/styled'
import { Box, Chip, Stack, Typography } from '@mui/material'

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
						label={<Typography variant="text_xs_regular">{l.code.toUpperCase()} {l.level}</Typography>}
						size="small"
						variant="filled"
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
