import styled from '@emotion/styled'
import { Box, Button, Chip, LinearProgress, Tooltip, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'

import type { PtoBalance } from '../model/types'

export interface BalanceCardProps {
	balance: PtoBalance
	onRequestClick?: () => void
	showHeader?: boolean
}

/**
 * Карточка баланса отпуска: всего / использовано / остаток + прогресс.
 * - Пороговые подсветки когда остаток < 20% или < 5 дней.
 * - Перенос (carryOver) — отдельный чип.
 * - Дата актуальности (asOf).
 */
export const BalanceCard: React.FC<BalanceCardProps> = ({ balance, onRequestClick, showHeader = false }) => {
	const total = Math.max(0, balance.total)
	const used = Math.min(total, Math.max(0, balance.used))
	const remaining = Math.max(0, total - used)
	const percent = total > 0 ? Math.round((used / total) * 100) : 0

	const lowByPercent = total > 0 && remaining / total <= 0.2
	const lowByDays = remaining <= 5
	const isLow = lowByPercent || lowByDays

	return (
		<Root aria-label="Баланс отпуска" role="region">
			{showHeader && (
				<Header>
					<Title variant="subtitle1">Баланс</Title>
					{onRequestClick && (
						<PrimaryButton variant="contained" onClick={onRequestClick}>
							Запросить отпуск
						</PrimaryButton>
					)}
				</Header>
			)}

			<Body>
				<KpiRow>
					<KPI aria-label="Всего дней">
						<KpiNum data-testid="kpi-total" data-variant="total">{total}</KpiNum>
						<KpiLabel>Всего</KpiLabel>
					</KPI>

					<KPI aria-label="Использовано дней">
						<KpiNum data-testid="kpi-used" data-variant="used">{used}</KpiNum>
						<KpiLabel>Использовано</KpiLabel>
					</KPI>

					<KPI aria-label="Остаток дней">
						<KpiNum data-testid="kpi-remaining" data-variant={isLow ? 'low' : 'remaining'}>
							{remaining}
						</KpiNum>
						<KpiLabel>Остаток</KpiLabel>
					</KPI>
				</KpiRow>

				<Tooltip
					placement="top"
					title={`Использовано ${used} из ${total} (${percent}%)`}
					arrow
				>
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

/* ===========================
   styled (Emotion)
   =========================== */

const Root = styled('section')`
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: 16px;
  background: ${({ theme }) => theme.palette.background.paper};
  overflow: hidden;
`

const Header = styled('header')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing(1.25, 1.5)};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`

const Title = styled(Typography)`
  font-weight: 600;
`

const PrimaryButton = styled(Button)`
  border-radius: 999px;
  text-transform: none;
  padding: ${({ theme }) => theme.spacing(0.75, 1.5)};

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.25)};
  }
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

const KPI = styled('div')`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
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
