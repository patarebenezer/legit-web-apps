export type IDeleteVariantCategory = {
  variantCatName: string
  isActive: boolean
}

export type IGetVariants = {
  pageSize: number
  pageIndex: number
  search: string
}

export type IGetListVariants = {
  pageSize: number
  pageIndex: number
  search: string
}

export type IUpdateVariants = {
  variantName: string
  price: number
  isActive: boolean
  variantCatId: number
}

export type IListVariants = {
  variantName: string
  variantCode: string
  variantPrice: number
  defaultItem: boolean
  variantId?: number
  variantExternalId?: string
}

export type IListVariantsEdit = {
  vcvId: string
  variantId?: number
  variantName: string
  variantCode: string
  price: number
  isDefault: boolean
  seqNo?: number
  variantExternalId?: string
}

export type PaginationState = {
  pageIndex: number
  pageSize: number
}

export type IVariantCategory = {
  variantCategoryId: number
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
  variantExternalId: string
  variantCatExternalId: string
  variantType: string
}

export type IPropsDeleteVariantCategory = {
  variantCategoryId: number
}

export type IFormVariantCategory = {
  variantNameCat: string
  variantCodeCat: string
  minimalQTY: number | string
  maximalQTY: number | string
  notes: string
  listVariant: IListVariants[]
}

export type IFormVariantCategoryEdit = {
  variantNameCat: string
  variantCodeCat: string
  minimalQTY: number | string
  maximalQTY: number | string
  notes: string
  listVariant: IListVariantsEdit[]
}
