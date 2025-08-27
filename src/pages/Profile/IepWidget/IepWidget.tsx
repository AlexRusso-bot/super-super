import styled from '@emotion/styled'
import { alpha, Avatar, Box, LinearProgress, Stack, Typography } from '@mui/material'

import { Card } from '@common'

import { EmptyState, Interests, Languages, Skills } from './components'

import type { ProfileData, ResumeFile } from './model'

export interface ProfileWidgetProps {
	data?: ProfileData
	loading?: boolean
	canEdit?: boolean
	onUploadResumes?: (files: File[]) => Promise<void> | void
	onDownloadResume?: (resume: ResumeFile) => void
	onDeleteResume?: (resume: ResumeFile) => Promise<void> | void
	onMakePrimary?: (resume: ResumeFile) => Promise<void> | void
	onCopyLink?: (url?: string) => void
	onNavigate?: (target: 'profile' | 'org' | 'resume' | 'project' | 'company') => void
}

export const IepWidget = ({
	data,
	loading,
}: ProfileWidgetProps) => {
	const d = data

	if (loading) {
		return (
			<Card sx={{ p: 2 }} variant="outlined">
				<Stack alignItems="center" direction="row" spacing={2}>
					<Avatar sx={{ width: 56, height: 56 }} />
					<Box sx={{ flex: 1 }}>
						<LinearProgress />
					</Box>
				</Stack>
				<Box sx={{ mt: 2 }}>
					<LinearProgress />
				</Box>
			</Card>
		)
	}

	if (!d) {
		return (
			<Card sx={{ p: 2 }} variant="outlined">
				<EmptyState label="Данные профиля недоступны" />
			</Card>
		)
	}

	return (
		<WidgetContainer>
			<Typography variant="text_md_regular">
				ИПР
			</Typography>
			<Skills skills={d.skills} />
			<Interests interests={d.interests} />
			<Languages languages={d.languages} />
		</WidgetContainer>
	)
}

const WidgetContainer = styled(Card)`
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.05)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
	max-width: 500px;
	height: fit-content;
`
