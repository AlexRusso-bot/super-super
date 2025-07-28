import styled from '@emotion/styled'
import { alpha, Box, FormControlLabel, Radio, RadioGroup, Typography } from '@mui/material'

import type { OptionItem } from '@models'

interface CustomRadioGroupProps<T> {
	options: OptionItem<T>[]
	value: T
	onChange: (value: T) => void
}

export const CustomRadioGroup = <T extends string>({
	options,
	value,
	onChange,
}: CustomRadioGroupProps<T>) => (
	<StyledRadioGroup value={value} onChange={e => onChange(e.target.value as T)}>
		{options.map(option => (
			<FormControlLabel
				key={option.value}
				control={<Radio sx={{ display: 'none' }} />}
				label={
					<StyledLabelBox
						selected={value === option.value}
						sx={{ border: '1px solid', borderColor: 'divider' }}
					>
						<Typography fontSize="28px">{option.icon}</Typography>
						<StyledLabel translate="no" variant="body2">
							{option.label}
						</StyledLabel>
					</StyledLabelBox>
				}
				sx={{ m: 0 }}
				value={option.value}
			/>
		))}
	</StyledRadioGroup>
)

const StyledRadioGroup = styled(RadioGroup)`
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
	gap: 12px;
	flex-wrap: wrap;
	width: 100%;
	@media (max-width: 768px) {
		gap: 4px;
	}
`

const StyledLabelBox = styled(Box)<{ selected: boolean; disabled?: boolean }>`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	width: 100px;
	height: 100px;
	background-color: ${({ theme, selected }) =>
		selected ? alpha(theme.palette.primary.main, 0.1) : 'transparent'};
	transition: background-color 0.3s ease-in-out;
	cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
	box-sizing: border-box;
	user-select: none;

	${({ disabled, theme, selected }) =>
		!disabled &&
		`
    &:hover {
      background-color: ${selected ? alpha(theme.palette.primary.main, 0.1) : alpha(theme.palette.primary.main, 0.05)};
    }
  `}

	&:focus-visible {
		outline: 2px solid ${({ theme }) => alpha(theme.palette.primary.main, 0.1)};
		outline-offset: 2px;
	}
	@media (max-width: 768px) {
		width: 80px;
		height: 80px;
	}

	& .MuiSvgIcon-root {
		color: ${({ theme }) => (theme.darkMode ? 'inherit' : `${theme.palette.primary.main}`)};
	}
`

const StyledLabel = styled(Typography)`
	font-weight: 500;
	text-align: center;
	max-width: 100px;
	word-wrap: break-word;
	overflow: hidden;
	text-overflow: ellipsis;
`
