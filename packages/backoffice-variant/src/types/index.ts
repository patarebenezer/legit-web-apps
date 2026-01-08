export interface IPropsListVariant {
  search: string
  limit: number
  pageIndex: number
}

export type IListVariant = {
  variantCatId: string
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
}

export type IApiResponse = {
  data: Array<IListVariant>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddVariant {
  variantName: string
  price: number | null
  isActive: boolean
  variantCatId: string
}

export interface IPropsAddCategory {
  variantCatName: string
  isActive: boolean
}

export type IData = {
  variantCatId: string
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
}

export type IPropsUpdateVariant = {
  variantName: string
  price: number
  isActive: boolean
  variantCatId: string
  variantCatName?: string
  categoryVariant?: string
}

export type IPropsDeleteVariant = {
  variantId: number
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  voucherID?: string
  type?: string
}
