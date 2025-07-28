import { memo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import styled from '@emotion/styled'
import { TextField as TextFieldMui, Box } from '@mui/material'

import type { SxProps, Theme } from '@mui/material'

interface Props {
	name: string
	label: string
	dataTestId: string
	placeholder?: string
	htmlType?: string
	autoComplete?: string
	sx?: SxProps<Theme>
}

export const FormTextField = memo(
	({ name, label, dataTestId, placeholder, htmlType = 'text', autoComplete }: Props) => {
		const { control } = useFormContext()

		return (
			<Controller
				control={control}
				name={name}
				render={({ field, fieldState: { error, invalid } }) => (
					<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
						<TextField
							{...field}
							autoComplete={autoComplete}
							color="primary"
							data-testid={`${dataTestId}-TextField-test_id`}
							error={invalid}
							helperText={error?.message}
							label={label}
							placeholder={placeholder}
							type={htmlType}
							variant="outlined"
							fullWidth
						/>
					</Box>
				)}
			/>
		)
	},
)

FormTextField.displayName = 'FormTextField'

const TextField = styled(TextFieldMui)(({ theme }) => ({
	'& .MuiOutlinedInput-root': {
		color: theme.palette.primary.main,
		'& fieldset': {
			borderColor: theme.palette.primary.main,
		},
		'&:hover fieldset': {
			borderColor: theme.palette.primary.dark,
		},
		'&.Mui-focused fieldset': {
			borderColor: theme.palette.primary.main,
		},
	},

	'& .MuiInputLabel-root': {
		color: theme.palette.primary.main,
	},

	'& .MuiInputLabel-root.Mui-focused': {
		color: theme.palette.primary.main,
	},

	'& .MuiFormHelperText-root': {
		color: theme.palette.error.main,
	},
}))
