import type { DialogProps } from '@mui/material'

export interface IProps extends DialogProps {
  defaultValues: Array<{
    outletCode: string
    outletName: string
    label: string
    checked: boolean
  }>
  onSubmit: (_formValues: any) => void
}
