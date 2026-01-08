export interface IProps {
  baseUrl: string
  branchCode: string
  cartId: string | string[] | undefined
  companyCode: string
  transId: string
}

export type IItemRecommendation = {
  data: IItemCategory[]
  name: string
  totalProduct: number
  visitPurpose: string
  visitPurposeId: string
}

export type IItemCategory = {
  basePrice: number
  dineInVoucher: boolean
  isShowOnFooma: boolean
  isShowOnPwa: boolean
  isBestSeller: boolean
  detail: string
  has_stock: boolean
  img_url: string
  price: number
  productId: string
  productName: string
  cashback: boolean
}

export type IActionToAddMenu = {
  productId: string
  visitPurpose: string
  visitPurposeId: string
}

export type IItemCart = {
  choosenVariants: ICategory[]
  id: string
  note: string
  originalPriceItem: number
  productId: string
  productImgUrl: string
  productName: string
  qty: number
  productOutletPrice: number
}

export type ICategory = {
  variantName: string
  variantPrice: number
}
