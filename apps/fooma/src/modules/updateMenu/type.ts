export interface IProps {
  baseUrl: string
  cartId: string | string[] | undefined
  outletId: number
  productId: string | string[] | undefined
  visitPurpose: string | string[] | undefined
  visitPurposeId: string | string[] | undefined
  companyCode: string
  transId: string
}

export type IDescription = {
  name: string
  detail: string
  isBestSeller: string
  originalPrice: number
  price: number
  cashback: boolean
  basePrice: number
  hasDineInVoucher: boolean
}

export type IActionSelectVariantRadio = {
  variant: IItemVariant
  variants: IItemVariant[]
}

export type IActionSelectVariantCheckBox = {
  variant: IItemVariant
  variants: IItemVariant[]
}

export type IParamsProduct = {
  cartItemId: string
  productQty: number
  note: string
  variants: IParamsProductVariant[]
}

export type IParamsProductVariant = {
  variantId: number
  variantQty: number
}

export type ICategory = {
  maxQty: number
  minQty: number
  variantCatId: number
  variantCatName: string
  variants: any[]
}

export type IItemVariant = {
  variantId: number
  variantName: string
  variantPrice: number
  variantQty: number
  has_stock: boolean
}

export type IActionSelectVariantCounter = {
  maxQty: number
  variant: IItemVariant
  variants: IItemVariant[]
  variantQty: number
}
