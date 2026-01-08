export type IProps = {
  open: boolean
  isDraft?: boolean
  isConfirmButtonLoading?: boolean
  isConfirmButtonDisabled?: boolean
  onConfirmButtonClick: () => void
  onClose: () => void
  onExited?: () => void
}
