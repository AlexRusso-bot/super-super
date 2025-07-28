import { memo } from 'react'
import styled from '@emotion/styled'
import { Box } from '@mui/material'

import type { ReactNode } from 'react'

export interface Section {
	id: string
	label: string
	component: ReactNode
}

interface Props {
	toc: ReactNode
	sections: Section[]
}

export const PageTemplate = memo(({ sections }: Props) => (
	<Layout>
		<Main>
			<Box>
				{sections.map(section => (
					<Section key={section.id} id={section.id}>
						{section.component}
					</Section>
				))}
			</Box>
		</Main>
	</Layout>
))

PageTemplate.displayName = 'PageTemplate'

const Layout = styled(Box)`
	display: flex;
	gap: ${({ theme }) => theme.spacing(4)};
	flex-grow: 1;
	flex-shrink: 1;
	flex-basis: auto;
	overflow: auto;
	height: 100%;
	position: relative;
	padding-right: ${({ theme }) => theme.spacing(4)};

	@media (max-width: 768px) {
		display: flex;
		flex-direction: column;
	}
`
const Main = styled('main')`
	display: flex;
	width: 100%;
	height: 100%;
	position: relative;
`

export const Section = styled('section')<{ bg?: string }>`
	padding: 80px 0;

	@media (max-width: 960px) {
		padding: 40px 0;
	}
`
