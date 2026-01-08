export interface IProps {
  actionToAddMenu: () => void
  data: IItemCategory
}

export type IItemCategory = {
  productName: string
  dineInVoucher: boolean
  has_stock: boolean
  isBestSeller: boolean
  isShowOnFooma: boolean
  isShowOnPwa: boolean
  hasDineInVoucher: boolean
  basePrice: number
  img_url: string
  price: number
  cashback: boolean
}
