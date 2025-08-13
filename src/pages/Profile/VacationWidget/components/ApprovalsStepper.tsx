import styled from '@emotion/styled'
import CancelIcon from '@mui/icons-material/Cancel'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive'
import SwapHorizIcon from '@mui/icons-material/SwapHoriz'
import {
	Chip,
	IconButton,
	Tooltip,
	Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'

import { formatDateTimeRu } from '../utils/formatting'

import type { Approver, ApproverStatus } from '../model/types'

export interface ApprovalsStepperProps {
	approvers?: Approver[]
	showHeader?: boolean
	/** Компактный режим уменьшает отступы и скрывает подписи ролей */
	compact?: boolean
	/** Действие «Напомнить» по ожидающим */
	onRemind?: (id: string) => void
	/** Действие «Переназначить» согласующего */
	onReassign?: (id: string) => void
}

export const ApprovalsStepper: React.FC<ApprovalsStepperProps> = ({
																														 approvers = [],
																														 showHeader = false,
																														 compact = false,
																														 onRemind,
																														 onReassign,
																													 }) => {
	if (!approvers?.length) {
		return (
			<Root aria-label="Согласования" role="region">
				{showHeader && <Title variant="subtitle1">Согласования</Title>}
				<Empty>Согласующие не назначены</Empty>
			</Root>
		)
	}

	return (
		<Root aria-label="Согласования" role="region">
			{showHeader && <Title variant="subtitle1">Согласования</Title>}

			<Steps>
				{approvers.map((a, idx) => {
					const last = idx === approvers.length - 1
					return (
						<Step key={a.id}>
							<Rail aria-hidden>
								<Bullet data-status={a.status}>{iconFor(a.status)}</Bullet>
								{!last && <RailLine />}
							</Rail>

							<StepCard data-status={a.status} tabIndex={0}>
								<Top>
									<Name title={a.name}>{a.name}</Name>
									<StatusChip
										color={chipColor(a.status)}
										label={labelFor(a.status)}
										size="small"
										variant={a.status === 'pending' ? 'outlined' : 'filled'}
									/>
								</Top>

								{!compact && a.role && (
									<Role title={a.role}>{a.role}</Role>
								)}

								<Bottom>
									{a.at && (
										<Muted>обновлено {formatDateTimeRu(a.at)}</Muted>
									)}

									<Actions>
										{a.status === 'pending' && onRemind && (
											<Tooltip title="Напомнить">
												<IconButton
													aria-label="Напомнить согласующему"
													size="small"
													onClick={() => onRemind?.(a.id)}
												>
													<NotificationsActiveIcon fontSize="small" />
												</IconButton>
											</Tooltip>
										)}
										{onReassign && (
											<Tooltip title="Переназначить">
												<IconButton
													aria-label="Переназначить согласующего"
													size="small"
													onClick={() => onReassign?.(a.id)}
												>
													<SwapHorizIcon fontSize="small" />
												</IconButton>
											</Tooltip>
										)}
									</Actions>
								</Bottom>
							</StepCard>
						</Step>
					)
				})}
			</Steps>
		</Root>
	)
}

/* ===========================
   helpers
   =========================== */

function labelFor(s: ApproverStatus): string {
	switch (s) {
		case 'approved': { return 'Одобрено'
		}
		case 'pending': {  return 'В ожидании'
		}
		case 'rejected': { return 'Отклонено'
		}
		default: {         return String(s)
		}
	}
}

function chipColor(s: ApproverStatus): 'default' | 'success' | 'error' | 'info' {
	switch (s) {
		case 'approved': { return 'success'
		}
		case 'rejected': { return 'error'
		}
		case 'pending': {  return 'info'
		}
		default: {         return 'default'
		}
	}
}

function iconFor(s: ApproverStatus) {
	switch (s) {
		case 'approved': { return <CheckCircleIcon fontSize="small" />
		}
		case 'rejected': { return <CancelIcon fontSize="small" />
		}
		case 'pending': {
			return <HourglassEmptyIcon fontSize="small" />
		}
		default: /* empty */ 
	}
}

/* ===========================
   styled (Emotion)
   =========================== */

const Root = styled('section')`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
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

const Steps = styled('ol')`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Step = styled('li')`
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: ${({ theme }) => theme.spacing(1)};
  align-items: start;
`

const Rail = styled('div')`
  position: relative;
  display: grid;
  place-items: center;
  padding-top: 2px;
`

const Bullet = styled('div')`
  inline-size: 20px;
  block-size: 20px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.palette.common.white};

  &[data-status='approved'] { background: ${({ theme }) => theme.palette.success.main}; }
  &[data-status='pending']  { background: ${({ theme }) => theme.palette.info.main}; }
  &[data-status='rejected'] { background: ${({ theme }) => theme.palette.error.main}; }
`

const RailLine = styled('div')`
  position: absolute;
  top: 24px;
  bottom: -8px;
  inline-size: 2px;
  background: ${({ theme }) => alpha(theme.palette.text.disabled, 0.4)};
`

const StepCard = styled('div')`
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: 12px;
  background: ${({ theme }) => theme.palette.background.paper};
  padding: ${({ theme }) => theme.spacing(1)};
  display: grid;
  gap: 4px;
  transition: background-color .15s ease, border-color .15s ease, box-shadow .15s ease;

  &:hover {
    background: ${({ theme }) => theme.palette.action.hover};
    border-color: ${({ theme }) => theme.palette.primary.light};
  }
  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.2)};
  }

  &[data-status='approved']  { border-color: ${({ theme }) => alpha(theme.palette.success.main, .5)}; }
  &[data-status='pending']   { border-color: ${({ theme }) => alpha(theme.palette.info.main, .5)}; }
  &[data-status='rejected']  { border-color: ${({ theme }) => alpha(theme.palette.error.main, .5)}; }
`

const Top = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Name = styled(Typography)`
  font-weight: 600;
  line-height: 1.2;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const StatusChip = styled(Chip)`
  height: 22px;
  border-radius: 999px;
  .MuiChip-label { padding-inline: 8px; }
`

const Role = styled(Typography)`
  color: ${({ theme }) => theme.palette.text.secondary};
`

const Bottom = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  flex-wrap: wrap;
`

const Muted = styled('span')`
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.9rem;
`

const Actions = styled('div')`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.5)};
  flex-shrink: 0;
`
