import styled from '@emotion/styled'
import { Box, Stack, Typography } from '@mui/material'

import { Chip } from '@common'

import { EmptyState } from './EmptyState'
import { SkillDots } from './SkillDots'

import type { Skill } from '../model'

export interface ProfileWidgetProps {
	skills?: Skill[]
}

export const Skills = ({ skills }: ProfileWidgetProps) => (
	<Container>
		<Typography variant="text_md_regular">
			Компетенции
		</Typography>
		{(skills?.length ?? 0) > 0 ? (
			<Stack direction="row" flexWrap="wrap" gap={0.5}>
				{skills?.map(s => (
					<Chip
						key={s.name}
						color="primary"
						label={
							<Box component="span" sx={{ display: 'inline-flex', alignItems: 'center' }}>
								<Typography color="primary" variant="text_xs_regular">{s.name}</Typography>
								<SkillDots level={s.level ?? 0} />
							</Box>
						}
						variant='filled'
					/>
				))}
			</Stack>
		) : (
			<EmptyState label="Нет указанных компетенций" />
		)}
	</Container>
)

const Container = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
`
