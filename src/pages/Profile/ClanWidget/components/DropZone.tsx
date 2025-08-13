import { useId, useRef, useState } from 'react'
import styled from '@emotion/styled'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import { Stack, Typography, CircularProgress } from '@mui/material'
import { alpha } from '@mui/material/styles'

export interface DropZoneProps {
	accept?: string
	handleFiles: (files: File[]) => void
	busy?: boolean
}

export const DropRoot = styled('label')`
	display: block;
	position: relative;
	border: 1px solid;
	border-color: ${({ theme }) => theme.palette.divider};
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	padding: ${({ theme }) => theme.spacing(1.5, 2)};
	background-color: ${({ theme }) => theme.palette.background.paper};
	transition:
		border-color 0.15s ease,
		background-color 0.15s ease,
		box-shadow 0.15s ease;
	cursor: pointer;
	outline: none;

	&[data-over='true'] {
		border-color: ${({ theme }) => theme.palette.primary.main};
		background-color: ${({ theme }) => theme.palette.action.hover};
	}

	&[data-busy='true'] {
		cursor: not-allowed;
		opacity: 0.7;
	}

	&:focus-visible {
		box-shadow: 0 0 0 2px ${({ theme }) => alpha(theme.palette.primary.main, 0.35)};
	}
`

export const HiddenInput = styled('input')`
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0 0 0 0);
	white-space: nowrap;
	border: 0;
`

export const Content = styled(Stack)`
	align-items: center;
	color: ${({ theme }) => theme.palette.text.primary};
`

export const DropZone = ({ accept = '.pdf,.doc,.docx', handleFiles, busy }: DropZoneProps) => {
	const [over, setOver] = useState(false)
	const inputId = useId()
	const inputRef = useRef<HTMLInputElement | null>(null)

	const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
		e.preventDefault()
		setOver(false)
		if (busy) return
		const files = Array.from(e.dataTransfer.files || [])
		if (files.length > 0) handleFiles(files)
	}

	const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (busy) return
		const files = e.target.files ? Array.from(e.target.files) : []
		if (files.length > 0) handleFiles(files)
		// сброс, чтобы повторно выбрать тот же файл
		e.currentTarget.value = ''
	}

	const onKeyDown = (e: React.KeyboardEvent<HTMLLabelElement>) => {
		if (busy) return
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault()
			inputRef.current?.click()
		}
	}

	return (
		<DropRoot
			aria-disabled={busy ? 'true' : 'false'}
			aria-label="Загрузить резюме"
			data-busy={busy ? 'true' : undefined}
			data-over={over ? 'true' : undefined}
			htmlFor={inputId}
			role="button"
			tabIndex={0}
			onDragLeave={() => setOver(false)}
			onDragOver={e => {
				e.preventDefault()
				if (!busy) setOver(true)
			}}
			// eslint-disable-next-line react/jsx-handler-names -- label
			onDrop={onDrop}
			// eslint-disable-next-line react/jsx-handler-names -- label
			onKeyDown={onKeyDown}
		>
			<Content direction="row" spacing={1}>
				{busy ? <CircularProgress size={18} /> : <CloudUploadIcon fontSize="small" />}
				<Typography variant="text_sm_regular">{busy ? 'Загрузка…' : 'Загрузить резюме'}</Typography>
			</Content>

			<HiddenInput
				ref={inputRef}
				accept={accept}
				id={inputId}
				type="file"
				multiple
				// eslint-disable-next-line react/jsx-handler-names -- input
				onChange={onChange}
			/>
		</DropRoot>
	)
}
