import styled from '@emotion/styled'
import { alpha, Avatar, Box, LinearProgress, Stack } from '@mui/material'

import { Card } from '@common'

import { EmptyState, Header, Interests, Languages, Resume, Skills } from './components'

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

export const ClanWidget = ({
	data,
	loading,
	canEdit,
	onUploadResumes,
	onDownloadResume,
	onDeleteResume,
	onMakePrimary,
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
			<Header
				company={d.company}
				department={d.department}
				fullName={d.fullName}
				photoUrl={d.photoUrl}
				position={d.position}
				project={d.project}
				startDate={d.startDate}
				status={d.status}
			/>

			<Resume
				canEdit={canEdit}
				handleDeleteResume={onDeleteResume}
				handleDownloadResume={onDownloadResume}
				handleMakePrimary={onMakePrimary}
				handleUploadResumes={onUploadResumes}
				resumes={d.resumes}
			/>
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
`
