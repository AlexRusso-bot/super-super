import styled from '@emotion/styled'
import { TextField as TextFieldMui } from '@mui/material'

export const TextField = styled(TextFieldMui)`
  /* input text (and placeholder) */
  & .MuiInputBase-input {
    ${({ theme }) => theme.typography.text_sm_regular};
  }
  /* floating label */
  & .MuiInputLabel-root {
    ${({ theme }) => theme.typography.text_sm_regular};
  }
`;