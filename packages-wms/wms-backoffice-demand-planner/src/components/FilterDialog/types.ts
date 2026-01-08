import type { DialogProps } from '@mui/material'
export interface IProps extends DialogProps {
  onSubmit: (_formValues: any) => void
}
