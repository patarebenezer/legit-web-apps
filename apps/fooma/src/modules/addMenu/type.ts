export interface IProps {
  baseUrl: string
  companyCode: string
  outletId: number
  productId: string | string[] | undefined
  transId: string
  visitPurpose: string | string[] | undefined
  visitPurposeId: string | string[] | undefined
}

export type IDescription = {
  name: string
  cashback: boolean
  detail: string
  isBestSeller: string
  originalPrice: number
  price: number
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

export type IActionSelectVariantRadio = {
  variant: IItemVariant
  variants: IItemVariant[]
}

export type IActionSelectVariantCheckBox = {
  variant: IItemVariant
  variants: IItemVariant[]
}

export type IActionSelectVariantCounter = {
  maxQty: number
  variant: IItemVariant
  variants: IItemVariant[]
  variantQty: number
}

export type IParamsProduct = {
  brandId: number
  note: string
  outletId: number
  platform: string
  productId: string
  productQty: number
  transactionTypeValue: string
  transId: string
  variants: IParamsProductVariant[]
  visitPurpose: string
  visitPurposeId: string
}

export type IParamsProductVariant = {
  variantId: number
  variantQty: number
}
