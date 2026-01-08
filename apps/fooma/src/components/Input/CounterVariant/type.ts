export interface IProps {
  actionSelectVariant: (_variantQty: number) => void
  label: string
  price: number
  stock: boolean
  variantQty: number
}
