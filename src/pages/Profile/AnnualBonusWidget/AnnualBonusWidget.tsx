import { Box, Typography } from '@mui/material'

import { WidgetContainer } from '@common'

interface Props {
	sum: string
	accrualDate: string
}

export const AnnualBonusWidget = ({ sum, accrualDate }: Props) => (
	<WidgetContainer>
		<Typography color="text.secondary" variant="text_md_regular">
			Годовая премия на текущий момент
		</Typography>
		<Typography maxWidth={170} variant="header_md_bold">
			{sum} ₽
		</Typography>
		<Box display="flex" justifyContent="space-between">
			<Box gap={1}>
				<Typography color="text.secondary" variant="text_sm_regular">
					Начислятся
				</Typography>
				<Typography variant="text_md_regular">{accrualDate}</Typography>
			</Box>
			<Box gap={1}>
				<Typography color="text.secondary" variant="text_sm_regular">
					Условия
				</Typography>
				<Typography variant="text_md_regular">PDF</Typography>
			</Box>
		</Box>
	</WidgetContainer>
)

AnnualBonusWidget.displayName = 'AnnualBonusWidget'
