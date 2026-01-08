import type { TextFieldProps } from '@mui/material/TextField'

export type IProps = TextFieldProps & {
  onClear?: () => void
  onValueChange?: (value: string) => void
}
