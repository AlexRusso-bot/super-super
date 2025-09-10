import { memo } from 'react'
import styled from '@emotion/styled'
import EvenIcon from '@mui/icons-material/Event'
import { alpha, Box, LinearProgress, Typography } from '@mui/material'

import { Chip, ClickableCard, LineProgress } from '@common'

interface Props {
	title: string
	status: string
	progress?: number
	statusColor: string
	date: string
	deadline: boolean
	desc: string
}

export const CardTask = memo(
	({ title, desc, status, date, progress, statusColor, deadline }: Props) => (
		<CardContainer flexDirection="column" justifyContent="flex-start">
			<CardContent deadline={deadline} statusColor={statusColor}>
				<Header>
					<Typography variant="text_md_bold">{title}</Typography>
					<ChipsContainer>
						<Chip label={status} />
						{deadline && <Chip color="error" label="Скоро закончится" />}
					</ChipsContainer>
				</Header>

				<Typography variant="text_md_regular">{desc}</Typography>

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
							<Typography color="text.secondary" variant="text_sm_regular">
								Время проведения: {date}
							</Typography>
						</Box>
					</DeadlineTime>
				</TimeContainer>
			</WhiteBackground>
		</CardContainer>
	),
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
	gap: ${({ theme }) => theme.spacing(1)};
	border-radius: ${({ theme }) => theme.shape.borderRadius}px;
	overflow: hidden;
	border: 1px solid ${({ theme }) => theme.palette.divider};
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
