export interface IProps {
  actionToAddMenu: () => void
  data: IItemCategory
}

export type IItemCategory = {
  basePrice: number
  detail: string
  dineInVoucher: boolean
  has_stock: boolean
  img_url: string
  isShowOnFooma: boolean
  isShowOnPwa: boolean
  isBestSeller: boolean
  price: number
  productName: string
  cashback: boolean
}
