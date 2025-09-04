import { useRef } from 'react'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import { Box, styled, Tooltip, IconButton as IconButtonMui } from '@mui/material'

interface Props {
	onFileSelect: (file: File) => void
	title: string
	accept: string
}

export const UploadButton = ({ onFileSelect, title, accept }: Props) => {
	const inputRef = useRef<HTMLInputElement | null>(null)

	const handleClick = () => {
		inputRef.current?.click()
	}

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0]
		if (file) {
			onFileSelect(file)
		}
		event.target.value = ''
	}

	return (
		<Box display="flex" flexDirection="column" gap={1} onClick={handleClick}>
			<Tooltip title={title}>
				<IconButton>
					<CloudUploadIcon fontSize="small" />
				</IconButton>
			</Tooltip>

			<input
				ref={inputRef}
				accept={accept}
				style={{ display: 'none' }}
				type="file"
				onChange={handleChange}
			/>
		</Box>
	)
}

const IconButton = styled(IconButtonMui)`
	width: 35px;
	height: 35px;
	background-color: ${({ theme }) => theme.palette.secondary.main};
`
