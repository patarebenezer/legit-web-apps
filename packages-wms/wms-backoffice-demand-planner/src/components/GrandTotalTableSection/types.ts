export interface IProps {
  id: string
  /** @default true */
  viewOnly?: boolean
  week?: number | null
  outletFilter?: Array<{
    outletCode: string
    outletName: string
    label: string
    checked: boolean
  }>
  onFilterButtonClick: () => void
  onStartUpdateQuantity: () => void
  onFinishUpdateQuantity: () => void
}
