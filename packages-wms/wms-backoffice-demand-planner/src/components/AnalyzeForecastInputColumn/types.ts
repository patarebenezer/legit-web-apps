export interface InputComponentProps {
  defaultValue?: string | number | null
  /** @default false */
  loading?: boolean
  onFloatValueChange?: (value?: number) => void
}

export interface IProps {
  id: string
  itemCode: string
  outletCode: string
  unitOfMeasure: string
  defaultValue?: string | number | null
  /** @default false */
  loading?: boolean
  onStartUpdateQuantity: () => void
  onFinishUpdateQuantity?: () => void
}
