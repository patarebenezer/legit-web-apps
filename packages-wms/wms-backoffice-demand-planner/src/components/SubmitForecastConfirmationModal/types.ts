import type { DialogProps } from '@mui/material/Dialog'

export interface IProps extends DialogProps {
  totalEntries: number
  onConfirmButtonClick: () => void
  onCancelButtonClick: () => void
}
