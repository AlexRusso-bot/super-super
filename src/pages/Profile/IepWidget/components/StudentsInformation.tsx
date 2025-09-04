import DescriptionIcon from '@mui/icons-material/Description'
import DownloadIcon from '@mui/icons-material/Download'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { Box, Typography, IconButton as IconButtonMui, styled, Tooltip } from '@mui/material'

import { PersonCard } from '@buisness'

import type { Students } from '../model'

interface Props {
	students: Students[]
}

export const StudentsInformation = ({ students }: Props) => {
	const getActions = () => (
		<>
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
		</>
	)

	return (
		<Box>
			<Typography variant="text_md_regular">ИПР моих бадаванов</Typography>
			<StudentsContainer>
				{students.map(student => (
					<PersonCard
						key={student.id}
						actions={getActions()}
						startIcon={
							<IconButton>
								<DescriptionIcon fontSize="small" />
							</IconButton>
						}
						subtitle={student.grade}
						title={student.fullName}
					/>
				))}
			</StudentsContainer>
		</Box>
	)
}

const StudentsContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
`
const IconButton = styled(IconButtonMui)`
	width: 30px;
	height: 30px;
	background-color: ${({ theme }) => theme.palette.secondary.main};
`
