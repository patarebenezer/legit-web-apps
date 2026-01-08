import type { DialogProps } from '@mui/material/Dialog'

export interface IProps extends DialogProps {
  totalInvalidEntries: number
  onConfirmButtonClick: () => void
  onCancelButtonClick: () => void
}
