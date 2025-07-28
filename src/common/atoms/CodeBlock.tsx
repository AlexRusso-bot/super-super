import { memo, useState } from 'react'
import CheckIcon from '@mui/icons-material/Check'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { Box, IconButton, Tooltip, Typography, Stack } from '@mui/material'

export const CodeBlock = memo(
	({ code, language = 'bash' }: { code: string; language?: string }) => {
		const [copied, setCopied] = useState(false)

		const handleCopy = async () => {
			await navigator.clipboard.writeText(code)
			setCopied(true)
			setTimeout(() => setCopied(false), 2000)
		}

		return (
			<Box
				sx={{
					position: 'relative',
					borderRadius: 2,
					backgroundColor: '#f5f5f5',
					fontFamily: 'monospace',
					overflowX: 'auto',
					fontSize: 13,
					border: '1px solid #e0e0e0',
				}}
			>
				<Stack
					alignItems="center"
					direction="row"
					justifyContent="space-between"
					sx={{
						px: 2,
						py: 1,
						borderBottom: '1px solid #e0e0e0',
						backgroundColor: '#fafafa',
					}}
				>
					<Typography
						color="text.secondary"
						sx={{ fontWeight: 600, textTransform: 'uppercase' }}
						variant="caption"
					>
						{language}
					</Typography>
					<Tooltip title={copied ? 'Copied!' : 'Copy to clipboard'}>
						<IconButton size="small" onClick={handleCopy}>
							{copied ? (
								<CheckIcon color="success" fontSize="small" />
							) : (
								<ContentCopyIcon fontSize="small" />
							)}
						</IconButton>
					</Tooltip>
				</Stack>

				<Box
					component="pre"
					sx={{
						m: 0,
						px: 2,
						py: 1.5,
						whiteSpace: 'pre-wrap',
					}}
				>
					<code>{code}</code>
				</Box>
			</Box>
		)
	},
)

CodeBlock.displayName = 'CodeBlock'
