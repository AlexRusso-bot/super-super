import { useState } from 'react'
import { Box, Button, styled, TextField, Typography } from '@mui/material'

import { Card, CustomSelect } from '@common'

import { DatePickerVacation } from './DatePickerVacation'

interface Option {
	code: string
	value: string
}

interface Props {
	vacationOptions: Option[]
	substitutesOptions: Option[]
}

export const RequestForm = ({ vacationOptions, substitutesOptions }: Props) => {
	const [substitute, setSubstitute] = useState('')
	const [type, setType] = useState('')
	const [comment, setComment] = useState('')

	return (
		<CardContainer>
			<Section>
				<Typography color="text.secondary" variant="text_md_regular">
					Выбери дату
				</Typography>
				<Box>
					<DatePickerVacation />
				</Box>
			</Section>
			<FormContainer>
				<CustomSelect
					lable="Выбери замещающего"
					options={substitutesOptions}
					setValue={substituteValue => setSubstitute(substituteValue || '')}
					value={substitute}
				/>
				<CustomSelect
					lable="Выбери тип отпуска"
					options={vacationOptions}
					setValue={typeValue => setType(typeValue || '')}
					value={type}
				/>
				<Section>
					<Typography color="text.secondary" variant="text_md_regular">
						Напиши комментарий
					</Typography>
					<TextField
						id="comment"
						minRows={3}
						placeholder="Например: релиз закрыт, беру отпуск после ретро"
						sx={{ width: '100%' }}
						value={comment}
						multiline
						onChange={e => setComment(e.target.value)}
					/>
				</Section>
				<Box display="flex" justifyContent="end">
					<Button variant="contained" onClick={() => console.log('submit')}>
						Отправить на согласование
					</Button>
				</Box>
			</FormContainer>
		</CardContainer>
	)
}

const Section = styled(Box)`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing(1)};
`

const FormContainer = styled(Box)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 100%;
	@media (max-width: 425px) {
		gap: ${({ theme }) => theme.spacing(1)};
	}
`

const CardContainer = styled(Card)`
	background: ${({ theme }) => theme.palette.secondary.main};
	display: flex;
	gap: ${({ theme }) => theme.spacing(2)};

	@media (max-width: 425px) {
		gap: ${({ theme }) => theme.spacing(1)};
		flex-direction: column;
	}
`
