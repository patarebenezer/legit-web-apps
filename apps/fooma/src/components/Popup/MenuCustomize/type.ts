export interface IProps {
  actionAddMenu: (_args: { id?: string }) => void
  actionClose: () => void
  data: []
  isOpen: boolean
}

export type ICartItem = {
  id: string
  productName: string
  qty: number
  choosenVariants: IVariant[]
}

export type IVariant = {
  variantName: string
}
