// src/widgets/vacation/components/RequestsList.tsx
import * as React from 'react'
import styled from '@emotion/styled'
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined'
import DownloadIcon from '@mui/icons-material/Download'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import {
	Button,
	Chip,
	IconButton,
	Tooltip,
	Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import {
	chipColorForStatus,
	labelPtoStatus,
	labelPtoType,
	formatDateTimeRu,
	formatRangeRu,
} from '../utils/formatting'

import type { PtoRequest, PtoStatus } from '../model/types'

export interface RequestsListProps {
	requests?: PtoRequest[]
	/** Максимум элементов (без пагинации). Если не задан — показываем все. */
	limit?: number
	/** Показать заголовок внутри компонента */
	showHeader?: boolean
	/** Сделать строку кликабельной */
	clickable?: boolean
	/** Действия */
	onOpen?: (id: string) => void
	onDownload?: (id: string) => void
	onCancel?: (id: string) => Promise<void> | void
}

export const RequestsList: React.FC<RequestsListProps> = ({
																										 requests = [],
																										 limit,
																										 showHeader = false,
																										 clickable = true,
																										 onOpen,
																										 onDownload,
																										 onCancel,
																									 }) => {
	const items = React.useMemo(() => {
		const sorted = [...requests].sort(
			(a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
		)
		return typeof limit === 'number' ? sorted.slice(0, limit) : sorted
	}, [requests, limit])

	return (
		<Root aria-label="Список заявок на отпуск" role="region">
			{showHeader && (
				<Header>
					<Title variant="subtitle1">Мои заявки</Title>
				</Header>
			)}

			{items.length === 0 ? (
				<Empty>Заявок пока нет</Empty>
			) : (
				<List>
					{items.map(req => (
						<Item
							key={req.id}
							data-status={req.status}
							role={clickable ? 'button' : 'group'}
							tabIndex={clickable ? 0 : -1}
							onClick={() => clickable && onOpen?.(req.id)}
							onKeyDown={e => {
								if (!clickable) return
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault()
									onOpen?.(req.id)
								}
							}}
						>
							<Left>
								<TopRow>
									<StatusChip
										color={chipColorForStatus(req.status)}
										label={labelPtoStatus(req.status)}
										size="small"
										variant={req.status === 'draft' || req.status === 'cancelled' ? 'outlined' : 'filled'}
									/>
									<TypeLabel variant="body2">{labelPtoType(req.type)}</TypeLabel>
								</TopRow>

								<MainRow>
									<RangeText title={formatRangeRu(req.range.from, req.range.to)}>
										{formatRangeRu(req.range.from, req.range.to)}
									</RangeText>
								</MainRow>

								<BottomRow>
									<Typography>{`Создано ${formatDateTimeRu(req.createdAt)}`}</Typography>
									{renderApprovals(req)}
								</BottomRow>
							</Left>

							<Right>
								<Tooltip title="Открыть">
									<IconButton size="small" onClick={e => { e.stopPropagation(); onOpen?.(req.id) }}>
										<OpenInNewIcon fontSize="small" />
									</IconButton>
								</Tooltip>

								<Tooltip title="Скачать заявление">
									<IconButton size="small" onClick={e => { e.stopPropagation(); onDownload?.(req.id) }}>
										<DownloadIcon fontSize="small" />
									</IconButton>
								</Tooltip>

								{(req.status === 'requested' || req.status === 'draft') && (
									<Tooltip title="Отменить">
										<IconButton
											size="small"
											onClick={e => { e.stopPropagation(); onCancel?.(req.id) }}
										>
											<CancelOutlinedIcon fontSize="small" />
										</IconButton>
									</Tooltip>
								)}
							</Right>
						</Item>
					))}
				</List>
			)}
		</Root>
	)
}

/* ============ helpers ============ */

function renderApprovals(req: PtoRequest) {
	if (!req.approvers?.length) return null
	const approved = req.approvers.filter(a => a.status === 'approved').length
	const pending = req.approvers.filter(a => a.status === 'pending').length
	const rejected = req.approvers.filter(a => a.status === 'rejected').length

	const parts: string[] = []
	if (approved) parts.push(`${approved} одобр.`)
	if (pending) parts.push(`${pending} в ожид.`)
	if (rejected) parts.push(`${rejected} отклон.`)

	return <SmallNote>{parts.join(' · ')}</SmallNote>
}

/* ============ styled ============ */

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
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.palette.action.hover};
    border-color: ${({ theme }) => theme.palette.primary.light};
  }
  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.22)};
  }

  /* Небольшая цветовая подсветка рамки по статусам */
  &[data-status='approved']  { border-color: ${({ theme }) => alpha(theme.palette.success.main, .5)}; }
  &[data-status='requested'] { border-color: ${({ theme }) => alpha(theme.palette.info.main, .5)}; }
  &[data-status='rejected']  { border-color: ${({ theme }) => alpha(theme.palette.error.main, .5)}; }
  &[data-status='cancelled'],
  &[data-status='draft']     { border-color: ${({ theme }) => theme.palette.divider}; }

  /* Если элемент используют как некликабельный контейнер */
  &[role='group'] {
    cursor: default;
    &:hover { background: ${({ theme }) => theme.palette.background.paper}; }
  }
`

const Left = styled('div')`
  min-width: 0;
  display: grid;
  gap: 2px;
`

const Right = styled('div')`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.5)};
  flex-shrink: 0;
`

const TopRow = styled('div')`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
`

const StatusChip = styled(Chip)`
  height: 22px;
  border-radius: 999px;
  .MuiChip-label { padding-inline: 8px; }
`

const TypeLabel = styled(Typography)`
  color: ${({ theme }) => theme.palette.text.secondary};
`

const MainRow = styled('div')`
  display: flex;
  align-items: baseline;
  gap: 6px;
`

const RangeText = styled(Typography)`
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const BottomRow = styled('div')`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  flex-wrap: wrap;
  color: ${({ theme }) => theme.palette.text.secondary};
`

const SmallNote = styled('span')`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.palette.text.secondary};
`
