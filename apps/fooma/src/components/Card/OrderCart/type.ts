export interface IProps {
  actionDecrease: () => void
  actionIncrease: () => void
  actionUpdate: () => void
  data: IItemCart
}

export type IItemCart = {
  choosenVariants: ICategory[]
  note: string
  originalPriceItem: number
  productImgUrl: string
  productName: string
  qty: number
  productOutletPrice: number
}

export type ICategory = {
  variantName: string
  variantPrice: number
}
