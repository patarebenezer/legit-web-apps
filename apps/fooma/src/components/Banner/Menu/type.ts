export interface IProps {
  actionToAddMenu: (_args: { productId: string }) => void
  data: IPropsData
}

export type IPropsData = {
  basePrice: number
  dineInVoucher: boolean
  isBestSeller: boolean
  isShowOnFooma: boolean
  isShowOnPwa: boolean
  has_stock: boolean
  cashback: boolean
  price: number
  productId: string
  productName: string
  img_url: string
}
