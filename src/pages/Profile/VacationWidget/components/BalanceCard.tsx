import styled from '@emotion/styled'
import { Box, Chip, LinearProgress, Tooltip, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

import { Card } from '@common'

import type { PtoBalance } from '../model/types'

export interface BalanceCardProps {
	balance: PtoBalance
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ balance }) => {
	const total = Math.max(0, balance.total)
	const used = Math.min(total, Math.max(0, balance.used))
	const remaining = Math.max(0, total - used)
	const percent = total > 0 ? Math.round((used / total) * 100) : 0

	const lowByPercent = total > 0 && remaining / total <= 0.2
	const lowByDays = remaining <= 5
	const isLow = lowByPercent || lowByDays

	return (
		<Root>
			<Typography variant="text_md_regular">Общая информация</Typography>
			<Container>
				<KpiRow>
					<KPI alignItems="flex-start">
						<Typography variant="header_md_bold">{total}</Typography>
						<Typography color="text.secondary" variant="text_md_regular">
							Всего
						</Typography>
					</KPI>

					<KPI alignItems="center">
						<Typography color="info" variant="header_md_bold">
							{used}
						</Typography>
						<Typography color="text.secondary" variant="text_md_regular">
							Использовано
						</Typography>
					</KPI>

					<KPI alignItems="flex-end">
						<Typography color="success" variant="header_md_bold">
							{remaining}
						</Typography>
						<Typography color="text.secondary" variant="text_md_regular">
							Остаток
						</Typography>
					</KPI>
				</KpiRow>

				<Tooltip placement="top" title={`Использовано ${used} из ${total} (${percent}%)`} arrow>
					<ProgressWrap>
						<LinearProgress
							aria-label="Прогресс использования отпуска"
							value={percent}
							variant="determinate"
						/>
					</ProgressWrap>
				</Tooltip>

				<MetaRow>
					<LeftMeta>
						{typeof balance.carryOver === 'number' && balance.carryOver > 0 && (
							<Chip label={`Перенос ${balance.carryOver} дн.`} size="small" />
						)}
						{isLow && (
							<Chip
								color="warning"
								label={remaining <= 5 ? 'Мало дней' : 'Низкий остаток'}
								size="small"
								variant="outlined"
							/>
						)}
					</LeftMeta>

					<RightMeta>
						<Typography color="text.secondary" variant="text_md_regular">
							{balance.asOf}
						</Typography>
					</RightMeta>
				</MetaRow>
			</Container>
		</Root>
	)
}

export default BalanceCard

const Root = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
`

const Container = styled(Card)`
	min-width: 500px;
	height: fit-content;
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(2)};
	background: ${({ theme }) => theme.palette.secondary.main};
	@media (max-width: 768px) {
		min-width: auto;
	}
`

const KpiRow = styled(Box)`
	display: flex;
	justify-content: space-between;
	gap: ${({ theme }) => theme.spacing(2)};
`

const KPI = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(0.5)};
`

const ProgressWrap = styled(Box)`
	.MuiLinearProgress-root {
		height: 10px;
		border-radius: 999px;
		background: ${({ theme }) => alpha(theme.palette.text.secondary, 0.15)};
		overflow: hidden;
	}
	.MuiLinearProgress-bar {
		border-radius: 999px;
	}

	&[data-low='true'] .MuiLinearProgress-bar {
		background-color: ${({ theme }) => theme.palette.warning.main};
	}
`

const MetaRow = styled(Box)`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: ${({ theme }) => theme.spacing(1)};
	flex-wrap: wrap;
`

const LeftMeta = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
`

const RightMeta = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
`
