/* eslint-disable @typescript-eslint/class-methods-use-this, no-restricted-globals, react/destructuring-assignment -- only for ErrorBoundary*/
import React from 'react'
import styled from '@emotion/styled'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { Accordion, AccordionDetails, AccordionSummary, Button, Typography } from '@mui/material'
import { getFontColor } from '@atomazing-org/design-system'

import type { ErrorInfo } from 'react'

interface ErrorBoundaryProps {
	children: React.ReactNode
}

interface ErrorBoundaryState {
	hasError: boolean
	error?: Error
	openClearDialog: boolean
}

/**
 * ErrorBoundary component that catches and displays errors.
 */

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
	constructor(props: ErrorBoundaryProps) {
		super(props)
		this.state = {
			hasError: false,
			openClearDialog: false,
		}
	}

	static getDerivedStateFromError(error: Error): ErrorBoundaryState {
		return {
			hasError: true,
			error,
			openClearDialog: false,
		}
	}

	componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
		// eslint-disable-next-line no-console -- allow for ErrorBoundary
		console.error('Error:', error)
		// eslint-disable-next-line no-console -- allow for ErrorBoundary
		console.error('Error Info:', errorInfo)
	}

	render() {
		if (this.state.hasError) {
			return (
				<Container>
					<ErrorHeader>
						<span>Oops! An error occurred.&nbsp;</span>
					</ErrorHeader>
					<div style={{ display: 'flex', gap: '12px' }}>
						<StyledButton color="warning" onClick={() => location.reload()}>
							<RefreshRoundedIcon /> &nbsp; Refresh Page
						</StyledButton>
					</div>
					<h3>
						<span style={{ color: '#ff3131', display: 'inline-block' }}>
							<ErrorOutlineRoundedIcon sx={{ verticalAlign: 'middle', mb: '4px' }} /> ERROR:
						</span>{' '}
						<span translate="no">
							[{this.state.error?.name}] {this.state.error?.message}
						</span>
					</h3>

					<ErrorAccordion disableGutters>
						<AccordionSummary expandIcon={<ErrorExpandIcon />}>
							<Typography fontSize={18} fontWeight={700}>
								<DescriptionRoundedIcon /> Error stack
							</Typography>
						</AccordionSummary>
						<AccordionDetails>
							<div style={{ opacity: 0.8, fontSize: '12px' }} translate="no">
								{this.state.error?.stack?.replace(this.state.error?.message, '')}
							</div>
						</AccordionDetails>
					</ErrorAccordion>
				</Container>
			)
		}

		return this.props.children
	}
}

const Container = styled.div`
	margin: 0 8vw;
	@media (max-width: 768px) {
		margin: 0;
	}
`

const ErrorHeader = styled.h1`
	margin-top: 32px;
	margin-bottom: 32px;
	font-size: 36px;
	color: #ff3131;
	text-align: center;
	display: flex;
	align-items: center;
	justify-content: center;
	@media (max-width: 768px) {
		text-align: left;
		justify-content: left;
		font-size: 30px;
		margin-top: 0;
		margin-bottom: 0;
	}
`

const ErrorAccordion = styled(Accordion)`
	background: ${({ theme }) => getFontColor(theme.palette.secondary.main)}18;
	box-shadow: none;
	padding: 4px;
	margin-bottom: 18px;
`

const ErrorExpandIcon = styled(ExpandMoreRoundedIcon)`
	font-size: 32px;
`

const StyledButton = styled(Button)`
	padding: 10px 30px;
	@media (max-width: 768px) {
		width: 100%;
	}
`
