import styled from '@emotion/styled'
import { Box, Chip, LinearProgress, Tooltip } from '@mui/material'
import { alpha } from '@mui/material/styles'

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
		<Root aria-label="Баланс отпуска" role="region">
			<Body>
				<KpiRow>
					<KPI alignItems="flex-start">
						<KpiNum data-testid="kpi-total" data-variant="total">
							{total}
						</KpiNum>
						<KpiLabel>Всего</KpiLabel>
					</KPI>

					<KPI alignItems="center">
						<KpiNum data-testid="kpi-used" data-variant="used">
							{used}
						</KpiNum>
						<KpiLabel>Использовано</KpiLabel>
					</KPI>

					<KPI alignItems="flex-end">
						<KpiNum data-testid="kpi-remaining" data-variant={isLow ? 'low' : 'remaining'}>
							{remaining}
						</KpiNum>
						<KpiLabel>Остаток</KpiLabel>
					</KPI>
				</KpiRow>

				<Tooltip placement="top" title={`Использовано ${used} из ${total} (${percent}%)`} arrow>
					<ProgressWrap data-low={isLow ? 'true' : undefined}>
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
						<Muted>
							Актуально на{' '}
							{new Intl.DateTimeFormat('ru-RU', {
								day: '2-digit',
								month: 'long',
								year: 'numeric',
							}).format(new Date(`${balance.asOf}T00:00:00Z`))}
						</Muted>
					</RightMeta>
				</MetaRow>
			</Body>
		</Root>
	)
}

export default BalanceCard

const Root = styled('section')`
	border: 1px solid ${({ theme }) => theme.palette.divider};
	border-radius: 16px;
	background: ${({ theme }) => theme.palette.background.paper};
	overflow: hidden;
`

const Body = styled(Box)`
	padding: ${({ theme }) => theme.spacing(1.5)};
	display: grid;
	gap: ${({ theme }) => theme.spacing(1.25)};
`

const KpiRow = styled('div')`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: ${({ theme }) => theme.spacing(1.5)};
	align-items: start;

	@media (max-width: 420px) {
		grid-template-columns: 1fr;
	}
`

const KPI = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: 2px;
	min-width: 0;
`

const KpiNum = styled('div')`
	font-size: 1.75rem;
	line-height: 1.1;
	font-weight: 700;

	&[data-variant='used'] {
		color: ${({ theme }) => theme.palette.info.main};
	}
	&[data-variant='remaining'] {
		color: ${({ theme }) => theme.palette.success.main};
	}
	&[data-variant='low'] {
		color: ${({ theme }) => theme.palette.warning.main};
	}
`

const KpiLabel = styled('div')`
	color: ${({ theme }) => theme.palette.text.secondary};
	font-size: 0.85rem;
`

const ProgressWrap = styled('div')`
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

const MetaRow = styled('div')`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: ${({ theme }) => theme.spacing(1)};
	flex-wrap: wrap;
`

const LeftMeta = styled('div')`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
`

const RightMeta = styled('div')`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(1)};
`

const Muted = styled('span')`
	color: ${({ theme }) => theme.palette.text.secondary};
	font-size: 0.9rem;
`
