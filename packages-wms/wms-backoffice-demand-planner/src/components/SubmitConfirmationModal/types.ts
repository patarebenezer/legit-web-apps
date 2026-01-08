import type { DialogProps } from '@mui/material'

export interface IProps extends DialogProps {
  description: string
  onConfirmButtonClick?: (() => void) | null
}
