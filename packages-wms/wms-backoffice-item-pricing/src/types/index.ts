import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListPriceGroup {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  code?: string
  name?: string
  unitOfMeasure?: string
  prices?: string
}

export interface IpropsUnitOfMeasure {
  id: string
  name: string
}

export type IListData = {
  product: IPropsSearchProduct
  unitOfMeasuare: IpropsUnitOfMeasure
  prices: IPropPrice[]
}
export type IListPrice = {
  masterItemPricingId: string
  priceGroup: number
  value: number
}
export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListData>
}
export type IPropsAdd = {
  dynamicRoute: string
}

export interface IPropsSearchProduct {
  code?: string
  name?: string
  id?: number
  sites?: string
}

export type IApiProductResponse = {
  data: IListProduct[]
}

export type IListProduct = {
  productId: number
  productName: string
  productCode: string
  baseUOM: string
  masterProductId: number
  itemCode: string
}

export type IApiUOMResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    productId: number
    masterProductId: null
    productName: null
    productType: null
    unitOfMeasureId: null
    unitOfMeasureName: string
    uOMLevel: number
    isPurchasedUOM: null
    conversionValue: number
  }>
}

export interface IPropsListUOM {
  itemId?: number | null
  uOMLevel?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export interface IPropPrice {
  masterProductPriceGroupId?: string
  masterPriceGroupId: string
  masterPriceGroupNumber?: number
  value: number
  price?: number
}
export interface IPropsAddTableMasterPrice {
  productId: string | boolean
  prices: IPropPrice[]
}

export interface IPropsEditPrice {
  productId: number
  prices: IPropPrice
}

export interface IPropsListToggle {
  active: boolean
  masterPriceGroupId: string | null
  number: number
  name: string
}

export interface IPropsDetailMasterPrice {
  code: string
  name: string
  productId: number
  unitOfMeasure: string
  prices: IPropPrice[]
}

export type IParamsExportData = {
  code?: string | null
  name?: string | null
  uom?: string | null
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type TForm = {
  groupPriceList: IPropsListToggle[]
}

export interface IPropsListItems {
  productName: string | null
  itemCode: string | null
  productCode: string | null
  baseUnitOfMeasureValue: string | null
  source: string | null
  isActive: boolean | null
  pOToleranceOver: number | null
  taxable: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}
