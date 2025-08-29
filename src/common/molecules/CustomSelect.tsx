import { Box, MenuItem, styled, Typography } from '@mui/material'

import { StyledSelect } from '../atoms'

interface Props {
	options: {
		code: string
		value: string
	}[]
	value: string
	setValue: (newValue?: string) => void
	lable: string
}

export const CustomSelect = ({ options, value, setValue, lable }: Props) => (
	<Box width="100%">
		<Typography color="text.secondary" variant="text_md_regular">
			{lable}
		</Typography>
		<StyledSelect
			id="replacement"
			renderValue={val => {
				if (!val) return 'Не выбран'
				const item = options.find(x => x.code === val)
				return item?.value ?? 'Не выбран'
			}}
			value={value ?? ''}
			displayEmpty
			onChange={e => setValue((e.target.value as string) || undefined)}
		>
			<StyledMenuItem value="">Не выбран</StyledMenuItem>
			{options.map(item => (
				<StyledMenuItem key={item.code} value={item.code}>
					{item.value}
				</StyledMenuItem>
			))}
		</StyledSelect>
	</Box>
)

const StyledMenuItem = styled(MenuItem)`
	padding: 12px 20px;
	margin: 0 8px;
	display: flex;
	gap: 12px;
`
