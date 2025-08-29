import styled from '@emotion/styled'
import { Select } from '@mui/material'
import { useResponsiveDisplay } from '@atomazing-org/design-system'

import type { SelectProps } from '@mui/material'

const UnstyledSelect = (props: SelectProps) => {
	const isMobile = useResponsiveDisplay()
	return (
		<Select
			MenuProps={{
				PaperProps: {
					style: {
						maxHeight: isMobile ? 400 : 220,
						overflowY: 'auto', // Make the dropdown scrollable if the content exceeds the height
					},
				},
				anchorOrigin: {
					vertical: 'bottom',
					horizontal: 'left',
				},
				transformOrigin: {
					vertical: 'top',
					horizontal: 'left',
				},
			}}
			fullWidth
			{...props}
		/>
	)
}

export const StyledSelect = styled(UnstyledSelect)`
	margin: 8px 0;
`
