import styled from '@emotion/styled'
import DownloadIcon from '@mui/icons-material/Download'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { Box, IconButton as IconButtonMui, Tooltip, Typography } from '@mui/material'

import { UploadButton, WidgetContainer } from '@common'

import { SkillDots, Tags, StudentsInformation } from './components'

import type { Language, ProfileData, Skill } from './model'

export interface Props {
	data: ProfileData
}

export const IepWidget = ({ data }: Props) => {
	const mapLanguagesToTags = (languages: Language[]) =>
		languages.map(language => `${language.code} ${language.level}`)

	const mapSkillsToTags = (languages: Skill[]) =>
		languages.map(skills => (
			<Box key={skills.name} alignItems="center" display="flex">
				<Typography variant="text_xs_regular">{skills.name}</Typography>
				<SkillDots level={skills.level ?? 0} />
			</Box>
		))

	return (
		<Container>
			<Header>
				<Typography variant="text_lg_bold">ИПР</Typography>
				<Box display="flex" gap={2}>
					<Tooltip title="Посмотреть в Docs">
						<IconButton>
							<OpenInNewIcon fontSize="small" />
						</IconButton>
					</Tooltip>
					<Tooltip title="Скачать">
						<IconButton>
							<DownloadIcon fontSize="small" />
						</IconButton>
					</Tooltip>
					<UploadButton accept=".xlsx,.xls" title="Загрузить новый ИПР" onFileSelect={() => null} />
				</Box>
			</Header>

			<Tags
				emptyLabel="Нет указанных компетенций"
				items={mapSkillsToTags(data.skills || [])}
				title="Компетенции"
			/>
			<Tags emptyLabel="Нет интересов" items={data.interests} title="Интересы" />
			<Tags
				emptyLabel="Языки не указаны"
				items={mapLanguagesToTags(data.languages || [])}
				title="Языки"
			/>
			<StudentsInformation students={data.studens} />
		</Container>
	)
}

const Header = styled(Box)`
	display: flex;
	justify-content: space-between;
`
const Container = styled(WidgetContainer)`
	max-width: 500px;
`

const IconButton = styled(IconButtonMui)`
	width: 35px;
	height: 35px;
	background-color: ${({ theme }) => theme.palette.secondary.main};
`
