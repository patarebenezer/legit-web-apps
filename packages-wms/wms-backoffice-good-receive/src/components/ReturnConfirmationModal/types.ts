export type IProps = {
  open: boolean
  isReturnActive: boolean
  defaultQtyReceived: number
  currentQtyReceived: number
  defaultQtyReturn: number
  currentQtyReturn: number
  onConfirmButtonClick: () => void
  onClose: () => void
}
