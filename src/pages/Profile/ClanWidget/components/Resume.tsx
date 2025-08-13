import * as React from 'react'
import styled from '@emotion/styled'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import DownloadIcon from '@mui/icons-material/Download'
import FilePresentIcon from '@mui/icons-material/FilePresent'
import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import {
	Chip,
	IconButton,
	LinearProgress,
	ListItem,
	Stack,
	Tooltip,
	Typography,
	Box,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { formatDate } from '@utils'

import { DropZone } from './DropZone'
import { EmptyState } from './EmptyState'

import type { ResumeFile } from '../model'

interface Props {
	resumes?: ResumeFile[]
	canEdit?: boolean
	handleDownloadResume?: (resume: ResumeFile) => void
	handleDeleteResume?: (resume: ResumeFile) => Promise<void> | void
	handleMakePrimary?: (resume: ResumeFile) => Promise<void> | void
	handleUploadResumes?: (files: File[]) => Promise<void> | void
}

export const Resume = ({
	resumes,
	canEdit,
	handleDownloadResume,
	handleDeleteResume,
	handleMakePrimary,
	handleUploadResumes,
}: Props) => {
	const [uploading, setUploading] = React.useState(false)

	const onUpload = async (files: File[]) => {
		if (!handleUploadResumes) return
		setUploading(true)
		try {
			await handleUploadResumes(files)
		} finally {
			setUploading(false)
		}
	}

	return (
		<Container>
			{canEdit && (
				<Box>
					<DropZone busy={uploading} handleFiles={onUpload} />
					{uploading && (
						<UploadProgress>
							<LinearProgress />
						</UploadProgress>
					)}
				</Box>
			)}

			{resumes && resumes.length > 0 ? (
				<Section>
					<Typography color="text.secondary" variant="text_md_regular">
						Резюме
					</Typography>

					<ResumeList>
						{resumes.map(resume => (
							<ResumeListItem key={resume.id} disableGutters>
								<ResumeCard tabIndex={0}>
									<ItemLeft>
										<FilePresentIcon fontSize="small" />
										<NameBlock>
											<NameRow>
												<Name title={resume.name} variant="text_sm_regular">
													{resume.name}
												</Name>
											</NameRow>

											{resume.updatedAt && (
												<Updated color="text.secondary" variant="text_xs_regular">
													обновлено {formatDate(resume.updatedAt)}
												</Updated>
											)}
										</NameBlock>
									</ItemLeft>

									<ItemActions>
										{resume.isPrimary && (
											<Chip color="primary" label={<Typography variant="text_xs_regular">основное</Typography>} size="small" variant="filled" />
										)}
										<Tooltip title="Скачать">
											<IconButton
												aria-label={`Скачать «${resume.name}»`}
												size="small"
												onClick={() => handleDownloadResume?.(resume)}
											>
												<DownloadIcon fontSize="small" />
											</IconButton>
										</Tooltip>

										<Tooltip title="Сделать основным">
											<IconButton
												aria-label={`Сделать «${resume.name}» основным`}
												size="small"
												onClick={() => handleMakePrimary?.(resume)}
											>
												{resume.isPrimary ? (
													<StarIcon color="warning" fontSize="small" />
												) : (
													<StarBorderIcon fontSize="small" />
												)}
											</IconButton>
										</Tooltip>

										<Tooltip title="Удалить">
											<IconButton
												aria-label={`Удалить «${resume.name}»`}
												size="small"
												onClick={() => handleDeleteResume?.(resume)}
											>
												<DeleteOutlineIcon fontSize="small" />
											</IconButton>
										</Tooltip>
									</ItemActions>
								</ResumeCard>
							</ResumeListItem>
						))}
					</ResumeList>
				</Section>
			) : (
				<EmptyWrap>
					<EmptyState
						label={canEdit ? 'Добавьте одно или несколько резюме' : 'Резюме не загружены'}
					/>
				</EmptyWrap>
			)}
		</Container>
	)
}

/* ===========================
   Styled components (Emotion)
   =========================== */

const Container = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
`

const Section = styled(Box)`
	display: flex;
	flex-direction: column;
`

const UploadProgress = styled(Box)`
	margin-top: ${({ theme }) => theme.spacing(1)};
`

const EmptyWrap = styled(Box)`
	margin-top: ${({ theme }) => theme.spacing(2)};
`

const ResumeList = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const ResumeListItem = styled(ListItem)`
	padding: 0;
	list-style: none;
`

const ResumeCard = styled(Box)`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: ${({ theme }) => theme.spacing(1)};
	width: 100%;
	border: 1px solid ${({ theme }) => theme.palette.divider};
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	background-color: ${({ theme }) => theme.palette.background.paper};
	transition:
		border-color 0.15s ease,
		background-color 0.15s ease,
		box-shadow 0.15s ease;

	&:hover {
		background-color: ${({ theme }) => theme.palette.action.hover};
		border-color: ${({ theme }) => theme.palette.primary.light};
	}

	&:focus-visible {
		outline: none;
		box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
	}
`

const ItemLeft = styled('div')`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
	min-width: 0; /* позволяет обрезать имя, если оно длинное */
	flex: 1 1 auto;
`

const NameBlock = styled('div')`
	display: flex;
	flex-direction: column;
	min-width: 0;
`

const NameRow = styled(Stack)`
	flex-direction: row;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
	min-width: 0;
`

const Name = styled(Typography)`
	max-width: 420px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
`

const Updated = styled(Typography)`
	line-height: 1.2;
`

const ItemActions = styled('div')`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(0.5)};
	flex: 0 0 auto;
`
