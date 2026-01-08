export interface IProps {
  baseUrl: string
  branchCode: string
  companyCode: string
  isSuccess: boolean
  outletId: number
  transId: string
}

export interface IPropsCategory {
  actionToAddMenu: (_args: { productId: string }) => void
  data: IDataCategory
  setterRef: (_prev: any) => void
}

export type IFavorite = {
  basePrice: number
  dineInVoucher: boolean
  hasDineInVoucher: boolean
  img_url: string
  isBestSeller: boolean
  price: number
  cashback: boolean
  productId: string
  productName: string
}

export type IItemCategory = {
  basePrice: number
  dineInVoucher: boolean
  isBestSeller: boolean
  detail: string
  isShowOnFooma: boolean
  isShowOnPwa: boolean
  hasDineInVoucher: boolean
  has_stock: boolean
  img_url: string
  price: number
  productId: string
  productName: string
  cashback: boolean
}

export type IDataCategory = {
  data: IItemCategory[]
  name: string
  totalProduct: number
}

export type IActionToAddMenu = {
  productId: string
}

export type IPropsHangingCart = {
  carts: { cartId: string }[]
  itemTotal: number
  priceTotal: number
}
