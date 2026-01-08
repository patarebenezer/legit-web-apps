export type IProps = {
  open: boolean
  isConfirmButtonLoading?: boolean
  isConfirmButtonDisabled?: boolean
  onConfirmButtonClick: () => void
  onClose: () => void
  onExited?: () => void
}
