import { memo } from 'react'
import styled from '@emotion/styled'
import EvenIcon from '@mui/icons-material/Event'
import HotelIcon from '@mui/icons-material/Hotel'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'
import WatchLaterIcon from '@mui/icons-material/WatchLater'
import { alpha, Box, LinearProgress, Typography } from '@mui/material'

import { Chip, ClickableCard, LineProgress } from '@common'

import type { ReactNode } from 'react'

interface Props {
	title: string
	status: string
	iconType: string
	daysCount: string
	date: string
	progress: number
	backgroundImage: ReactNode
}

export const RecomendationCard = memo(
	({ title, status, daysCount, date, iconType, progress, backgroundImage }: Props) => {
		const render = () => {
			if (iconType === 'longWeekend') {
				return <HotelIcon fontSize="small" />
			}
			if (iconType === 'lowCapacity') {
				return <TrendingDownIcon fontSize="small" />
			}
			if (iconType === 'noOverlap') {
				return <PeopleAltOutlinedIcon fontSize="small" />
			}
			return null
		}

		return (
			<CardContainer flexDirection="column" justifyContent="flex-start">
				<CardContent>
					<Header>
						{iconType && <IconContainer>{render()}</IconContainer>}
						<Typography variant="text_md_bold">{title}</Typography>
					</Header>
					<ChipsContainer>
						<Chip label={status} />
					</ChipsContainer>
					<LineProgress size="small">
						<LinearProgress
							aria-label="Прогресс использования отпуска"
							value={progress}
							variant="determinate"
						/>
					</LineProgress>
				</CardContent>
				<WhiteBackground>
					<TimeContainer>
						<DeadlineTime>
							<Box alignItems="center" display="flex" gap={1}>
								<EvenIcon fontSize="small" />
								<Typography color="text.secondary" variant="text_xs_regular">
									Даты: {date}
								</Typography>
							</Box>
						</DeadlineTime>
						<CreatedTime>
							<Box alignItems="center" display="flex" gap={1}>
								<WatchLaterIcon fontSize="small" />
								<Typography color="text.secondary" variant="text_xs_regular">
									Количество дней: {daysCount}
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

RecomendationCard.displayName = 'RecomendationCard'

const CardContainer = styled(ClickableCard)`
	position: relative;
	padding: 0;
	gap: 0;
	border-radius: ${({ theme }) => theme.shape.borderRadius}px;
	overflow: hidden;
	border: 1px solid ${({ theme }) => theme.palette.divider};
	width: 300px;
	@media (max-width: 425px) {
		width: 100%;
	}
`

const CardContent = styled(Box)`
	z-index: 1;
	display: flex;
	flex-direction: column;
	padding: ${({ theme }) => theme.spacing(1, 1.25)};
	box-sizing: border-box;
	gap: ${({ theme }) => theme.spacing(0.5)};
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

const TimeContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 100%;
	z-index: 1;
	box-sizing: border-box;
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
