// src/widgets/vacation/components/Recommendations.tsx
import * as React from 'react'
import styled from '@emotion/styled'
import HotelIcon from '@mui/icons-material/Hotel'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'
import {
	Box,
	Button,
	Chip,
	IconButton,
	Tooltip,
	Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { formatRangeWithDays, labelRecommendationReason } from '../utils/formatting'

import type { DateRange, Recommendation } from '../model/types'

export interface RecommendationsProps {
	recommendations?: Recommendation[]
	/** Нажатие на «Применить» — передаём выбранный диапазон наружу */
	handleApply?: (range: DateRange) => void
	/** Показ «пояснения» по рекомендации (необязательно) */
	onExplain?: (rec: Recommendation) => void
	/** Встроенный заголовок (если компонент используется автономно) */
	showHeader?: boolean
	/** Ограничить количество карточек без пагинации */
	limit?: number
}

/**
 * Рекомендации по выбору дат отпуска:
 * - причины: низкая загрузка команды / длинные выходные / без пересечений
 * - форматирование диапазона: "12–18 сентября 2025 • 7 дней"
 * - score: 0..1 (если есть) — мини-индикатор пригодности
 */
export const Recommendations: React.FC<RecommendationsProps> = ({
																													 recommendations = [],
																													 handleApply,
																													 onExplain,
																													 showHeader = false,
																													 limit,
																												 }) => {
	const items = React.useMemo(() => {
		const arr = [...recommendations]
		// При наличии score — сортируем по убыванию
		arr.sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
		return typeof limit === 'number' ? arr.slice(0, limit) : arr
	}, [recommendations, limit])

	return (
		<Root aria-label="Рекомендации по отпускам" role="region">
			{showHeader && (
				<Header>
					<Title variant="subtitle1">Рекомендации</Title>
				</Header>
			)}

			{items.length === 0 ? (
				<Empty>Пока нет рекомендаций</Empty>
			) : (
				<List>
					{items.map((r, idx) => (
						<Item key={`${r.from}-${r.to}-${r.reason}-${idx}`}>
							<Left>
								<IconPill data-reason={r.reason}>
									{iconForReason(r.reason)}
								</IconPill>

								<Main>
									<TopRow>
										<ReasonLabel variant="body2">
											{labelRecommendationReason(r.reason)}
										</ReasonLabel>

										{typeof r.score === 'number' && (
											<ScoreWrap title={`Пригодность: ${Math.round(r.score * 100)}%`}>
												<ScoreBar data-value={Math.max(0, Math.min(1, r.score))} />
												<ScoreText>{Math.round(r.score * 100)}%</ScoreText>
											</ScoreWrap>
										)}
									</TopRow>

									<RangeText title={formatRangeWithDays(r)}>
										{formatRangeWithDays(r)}
									</RangeText>

									<Chips>
										<Chip
											label="Не пересекается с ключевыми встречами"
											size="small"
											variant="outlined"
										/>
									</Chips>
								</Main>
							</Left>

							<Right>
								{onExplain && (
									<Tooltip title="Почему это рекомендуем?">
										<IconButton
											aria-label="Пояснение к рекомендации"
											size="small"
											onClick={() => onExplain?.(r)}
										>
											<InfoOutlinedIcon fontSize="small" />
										</IconButton>
									</Tooltip>
								)}

								<PrimaryButton
									variant="contained"
									onClick={() => handleApply?.({ from: r.from, to: r.to })}
								>
									Применить
								</PrimaryButton>
							</Right>
						</Item>
					))}
				</List>
			)}
		</Root>
	)
}

export default Recommendations

/* ===========================
   helpers
   =========================== */

function iconForReason(reason: Recommendation['reason']) {
	switch (reason) {
		case 'long_weekend': {
			return <HotelIcon fontSize="small" />
		}
		case 'no_overlap': {
			return <PeopleAltOutlinedIcon fontSize="small" />
		}
		case 'low_capacity':
		default: {
			return <TrendingDownIcon fontSize="small" />
		}
	}
}

/* ===========================
   styled (Emotion)
   =========================== */

const Root = styled('section')`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Header = styled('header')`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Title = styled(Typography)`
  font-weight: 600;
`

const Empty = styled('div')`
  padding: ${({ theme }) => theme.spacing(2)};
  border: 1px dashed ${({ theme }) => alpha(theme.palette.text.secondary, 0.3)};
  border-radius: 12px;
  color: ${({ theme }) => theme.palette.text.secondary};
  text-align: center;
`

const List = styled('ul')`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Item = styled('li')`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => theme.spacing(1)};
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: 12px;
  background: ${({ theme }) => theme.palette.background.paper};
  transition: background-color .15s ease, border-color .15s ease, box-shadow .15s ease;

  &:hover {
    background: ${({ theme }) => theme.palette.action.hover};
    border-color: ${({ theme }) => theme.palette.primary.light};
  }
  &:focus-within {
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.18)};
  }
`

const Left = styled('div')`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${({ theme }) => theme.spacing(1)};
  min-width: 0;
`

const Right = styled('div')`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  flex-shrink: 0;
`

const IconPill = styled('div')`
  inline-size: 32px;
  block-size: 32px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.palette.common.white};

  &[data-reason='low_capacity'] {
    background: ${({ theme }) => theme.palette.info.main};
  }
  &[data-reason='long_weekend'] {
    background: ${({ theme }) => theme.palette.success.main};
  }
  &[data-reason='no_overlap'] {
    background: ${({ theme }) => theme.palette.primary.main};
  }
`

const Main = styled('div')`
  min-width: 0;
  display: grid;
  gap: 4px;
`

const TopRow = styled('div')`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  flex-wrap: wrap;
`

const ReasonLabel = styled(Typography)`
  color: ${({ theme }) => theme.palette.text.secondary};
`

const RangeText = styled(Typography)`
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Chips = styled('div')`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(0.5)};
`

const ScoreWrap = styled('div')`
  position: relative;
  display: inline-grid;
  grid-template-columns: 80px auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
`

const ScoreBar = styled('span')<{ 'data-value'?: number }>`
  display: block;
  inline-size: 80px;
  block-size: 8px;
  border-radius: 999px;
  background: ${({ theme }) => alpha(theme.palette.text.secondary, 0.2)};
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    inline-size: ${({ 'data-value': v }) => `${Math.round((v ?? 0) * 100)}%`};
    background: ${({ theme }) => theme.palette.primary.main};
  }
`

const ScoreText = styled('span')`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.palette.text.secondary};
`

const PrimaryButton = styled(Button)`
  border-radius: 999px;
  text-transform: none;
  padding: ${({ theme }) => theme.spacing(0.75, 1.5)};

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.22)};
  }
`
