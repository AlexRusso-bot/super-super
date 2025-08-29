import { Fragment, memo } from 'react'
import styled from '@emotion/styled'
import EvenIcon from '@mui/icons-material/Event'
import WatchLaterIcon from '@mui/icons-material/WatchLater'
import { alpha, Box, LinearProgress, Typography } from '@mui/material'

import confluence from '@assets/confluence.svg'
import googleForms from '@assets/google-forms.png'
import hurma from '@assets/hurma.png'
import jira from '@assets/jira.svg'
import pampa from '@assets/pampa.png'
import { Chip, ClickableCard, LineProgress } from '@common'

import type { ReactNode } from 'react'

interface Props {
	title: string
	status: string
	links?: { type: string; href: string }[]
	created: string
	progress?: number
	statusColor: string
	deadline: boolean
	backgroundImage: ReactNode
}

export const CardTask = memo(
	({ title, status, deadline, created, links, progress, statusColor, backgroundImage }: Props) => {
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
			<CardContainer flexDirection="column" justifyContent="flex-start">
				<CardContent deadline={deadline} statusColor={statusColor}>
					<Header>
						{links &&
							links.map((link, index) => (
								<Fragment key={index}>
									<IconContainer>{render(link)}</IconContainer>
								</Fragment>
							))}
						<Typography variant="text_md_bold">{title}</Typography>
					</Header>
					<ChipsContainer>
						<Chip label={status} />
						{deadline && <Chip color="error" label="пора закрыть" />}
					</ChipsContainer>
					{progress && (
						<LineProgress size="small">
							<LinearProgress
								aria-label="Прогресс использования отпуска"
								value={progress}
								variant="determinate"
							/>
						</LineProgress>
					)}
				</CardContent>
				<WhiteBackground>
					<TimeContainer deadline={deadline}>
						<DeadlineTime>
							<Box alignItems="center" display="flex" gap={1}>
								<EvenIcon fontSize="small" />
								<Typography color="text.secondary" variant="text_xs_regular">
									Крайний срок: {created}
								</Typography>
							</Box>
						</DeadlineTime>
						<CreatedTime>
							<Box alignItems="center" display="flex" gap={1}>
								<WatchLaterIcon fontSize="small" />
								<Typography color="text.secondary" variant="text_xs_regular">
									Создана: {created}
								</Typography>
							</Box>
						</CreatedTime>
					</TimeContainer>
				</WhiteBackground>
				{backgroundImage}
			</CardContainer>
		)
	},
)

CardTask.displayName = 'CardTask'

const CardContent = styled(Box, {
	shouldForwardProp: prop => prop !== 'deadline' && prop !== 'statusColor',
})<{ deadline?: boolean; statusColor: string }>`
	z-index: 1;
	display: flex;
	flex-direction: column;
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	box-sizing: border-box;
	gap: ${({ theme }) => theme.spacing(0.5)};
	min-width: 250px;
	width: 100%;
`

const ChipsContainer = styled(Box)`
	display: flex;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const CreatedTime = styled(Box)`
	display: flex;
	justify-content: space-between;
	width: 100%;
	border-top: 1px solid ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	box-sizing: border-box;
`

const DeadlineTime = styled(Box)`
	display: flex;
	justify-content: space-between;
	width: 100%;
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	box-sizing: border-box;
`

const TimeContainer = styled(Box, {
	shouldForwardProp: prop => prop !== 'deadline',
})<{ deadline?: boolean }>`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 100%;
	z-index: 1;
	box-sizing: border-box;
	${({ theme, deadline }) =>
		deadline
			? `
        background: ${alpha(theme.palette.error.main, 0.1)};
      `
			: `unset`}
`

const CardContainer = styled(ClickableCard)`
	position: relative;
	padding: 0;
	gap: 0;
	border-radius: ${({ theme }) => theme.shape.borderRadius}px;
	overflow: hidden;
	border: 1px solid ${({ theme }) => theme.palette.divider};
`

const Icon = styled('img')`
	object-fit: contain;
	width: 24px;
	height: 24px;
`

const IconContainer = styled(Box)`
	display: flex;
	justify-content: center;
	align-items: center;
	width: 40px;
	height: 40px;
	background-color: ${({ theme }) => theme.palette.secondary.main};
	border-radius: 100%;
`

const Header = styled(Box)`
	display: flex;
	justify-content: flex-start;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
`

const WhiteBackground = styled(Box)`
	z-index: 1;
	width: 100%;
	background-color: ${({ theme }) => theme.palette.secondary.main};
	overflow: hidden;
	border-bottom-left-radius: ${({ theme }) => theme.shape.borderRadius}px;
	border-bottom-right-radius: ${({ theme }) => theme.shape.borderRadius}px;
`
