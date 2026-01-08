export type IItemCategory = {
  basePrice: number
  dineInVoucher: boolean
  isBestSeller: boolean
  detail: string
  has_stock: boolean
  isShowOnFooma: boolean
  isShowOnPwa: boolean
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

export interface IProps {
  baseUrl: string
  branchCode: string
  companyCode: string
  isSuccess: boolean
  transId: string
  cartId: any
}

export type IActionToAddMenu = {
  productId: string
}
