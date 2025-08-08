import { memo } from 'react'
import styled from '@emotion/styled'
import { useLingui } from '@lingui/react'
import DownloadIcon from '@mui/icons-material/Download'
import { Box, Typography, Avatar, Divider, IconButton, Tooltip, alpha } from '@mui/material'

import { Card } from '@common'

export const Profile = memo(() => {
	useLingui()

	return (
		<PageWrapper>
			<SectionCard>
				<SectionHeader>
					<Typography variant="text_lg_bold">👤 Персональные данные</Typography>
					<Tooltip title="Скачать резюме (PDF)">
						<IconButton>
							<DownloadIcon fontSize="small" />
						</IconButton>
					</Tooltip>
				</SectionHeader>
				<ProfileInfo>
					<Avatar sx={{ width: 64, height: 64 }} />
					<Box>
						<Typography variant="text_md_bold">Иван Иванов</Typography>
						<Typography variant="text_sm_regular">Разработчик, Отдел фронтенда</Typography>
						<Typography variant="text_sm_regular">Стаж: 3 года с марта 2021</Typography>
					</Box>
				</ProfileInfo>
				<Typography color="text.secondary" variant="text_sm_regular">
					Навыки: React, TypeScript, Node.js, GraphQL
				</Typography>
			</SectionCard>

			<SectionCard>
				<Typography variant="text_lg_bold">👥 Команда и оргструктура</Typography>
				<Divider sx={{ my: 1 }} />
				<Typography variant="text_sm_regular">
					Состав команды, график отпусков, оргструктура, дни рождения
				</Typography>
			</SectionCard>

			<SectionCard>
				<Typography variant="text_lg_bold">📆 Отпуска и календарь</Typography>
				<Divider sx={{ my: 1 }} />
				<Typography variant="text_sm_regular">
					Остаток отпускных дней, подача заявки, история, рекомендации
				</Typography>
			</SectionCard>

			<SectionCard>
				<Typography variant="text_lg_bold">🎯 Цели и прогресс</Typography>
				<Divider sx={{ my: 1 }} />
				<Typography variant="text_sm_regular">
					Цели на год, KPI, прогресс компании, премирование
				</Typography>
			</SectionCard>

			<SectionCard>
				<Typography variant="text_lg_bold">📝 Оценка и обратная связь</Typography>
				<Divider sx={{ my: 1 }} />
				<Typography variant="text_sm_regular">
					Опросы, самооценка, напоминания, переход в Hurma
				</Typography>
			</SectionCard>

			<SectionCard>
				<Typography variant="text_lg_bold">💬 Пульс и благодарности</Typography>
				<Divider sx={{ my: 1 }} />
				<Typography variant="text_sm_regular">
					Настроение, история, отправка и просмотр благодарностей
				</Typography>
			</SectionCard>

			<SectionCard>
				<Typography variant="text_lg_bold">📊 Статистика и аналитика</Typography>
				<Divider sx={{ my: 1 }} />
				<Typography variant="text_sm_regular">Возраст, стаж, численность, графики</Typography>
			</SectionCard>
		</PageWrapper>
	)
})

Profile.displayName = 'Profile'

const PageWrapper = styled(Box)`
	display: flex;
	flex-wrap: wrap;
	gap: ${({ theme }) => theme.spacing(3)};
	padding-bottom: 40px;
`

const SectionCard = styled(Card)`
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.05)};
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
	padding: ${({ theme }) => theme.spacing(2)};
	width: fit-content;
`

const SectionHeader = styled(Box)`
	display: flex;
	align-items: center;
	justify-content: space-between;
`

const ProfileInfo = styled(Box)`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing(2)};
`
