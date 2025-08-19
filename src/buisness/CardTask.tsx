import { Fragment, memo } from 'react'
import styled from '@emotion/styled'
import WatchLaterIcon from '@mui/icons-material/WatchLater'
import { alpha, Box, LinearProgress, Typography } from '@mui/material'

import confluence from '@assets/confluence.svg'
import googleForms from '@assets/google-forms.png'
import hurma from '@assets/hurma.png'
import jira from '@assets/jira.svg'
import pampa from '@assets/pampa.png'
import { Card, Chip, LineProgress } from '@common'

interface Props {
	title: string
	status: string
	links: { type: string; href: string }[]
	priority?: string
	dedline: string
	progress?: number
	statusColor: 'success' | 'default' | 'info' | 'warning' | 'error'
}

export const CardTask = memo(
	({ title, status, priority, dedline, links, progress, statusColor }: Props) => {
		const render = (link: { type: string; href: string }) => {
			if (link.type === 'jira') {
				return <Icon alt="jira" src={jira} />
			}
			if (link.type === 'confluence') {
				return <Icon alt="confluence" src={confluence} />
			}
			if (link.type === 'pampa') {
				return <Icon alt="pampa" src={pampa} />
			}
			if (link.type === 'hurma') {
				return <Icon alt="hurma" src={hurma} />
			}
			if (link.type === 'googleForms') {
				return <Icon alt="googleForms" src={googleForms} />
			}
			return null
		}

		return (
			<TaskContainer>
				<Box display="flex" gap={1} justifyContent="space-between">
					<Typography variant="text_md_bold">{title}</Typography>
					{priority && <Chip color="primary" label={priority} size="small" />}
				</Box>
				<Chip color={statusColor} label={status} size="medium" />
				{progress && (
					<LineProgress size="small">
						<LinearProgress
							aria-label="Прогресс использования отпуска"
							value={progress}
							variant="determinate"
						/>
					</LineProgress>
				)}
				<ButtonContainer>
					<Box display="flex" gap={1}>
						{links.map((link, index) => (
							<Fragment key={index}>{render(link)}</Fragment>
						))}
					</Box>
					<Box alignItems="center" display="flex" gap={1}>
						<WatchLaterIcon color="disabled" />
						<Typography color="text.secondary" variant="text_md_regular">
							{dedline}
						</Typography>
					</Box>
				</ButtonContainer>
			</TaskContainer>
		)
	},
)

CardTask.displayName = 'CardTask'

const TaskContainer = styled(Card)`
	width: 250px;
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.1)};
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: ${({ theme }) => theme.spacing(1)};
	cursor: pointer;
	&:hover {
		transform: translateY(-2px);
		opacity: 0.8;
	}
`

const ButtonContainer = styled(Box)`
	display: flex;
	justify-content: space-between;
	border-top: 1px solid ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
	padding-top: 8px;
	margin-left: -12px;
	margin-right: -12px;
	& > * {
		margin-left: 12px;
		margin-right: 12px;
	}
`
const Icon = styled('img')`
	object-fit: contain;
	width: 24px;
	height: 24px;
`
