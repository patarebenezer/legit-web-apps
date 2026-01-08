import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListRecipe {
  limit: number
  pageIndex: number
  productCode?: string
  productName?: string
  materialProductCode?: string
  materialProductName?: string
  qtyUnit?: string
  unitOfMeasure?: string
  substituteSeq?: string
  substituteProductCode?: string
  scrapFactor?: string
  deductWarehouseTypeName?: string
  isBackflush?: string
  yield?: string
  yieldUom?: string
  orderBy?: string
  sortBy?: string
}

export type IListRecipe = {
  materialProductCode: string
  scrapFactor: number
  substituteProductId: string | null
  productId: number
  unitOfMeasure: string
  substituteSeq: number
  isBlackflush: boolean
  materialProductName: string
  deductWarehouseTypeId: number
  recipeId: string
  productName: string
  yieldUom: string
  substituteProductCode: string | null
  productCode: string
  yield: number
  substituteProductName: string | null
  qtyUnit: number
  recipeProductId: string
  deductWarehouseTypeName: string
  materialProductId: number
}

export type IApiResponse = {
  data: Array<IListRecipe>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddRecipe {
  masterProductId: string
  deductWarehouseTypeId: string
  isBackflush: boolean
  yield: string
  recipeDetail: Array<{
    masterProductId: string
    qtyUnit: string
    scrapFactor: string
    substitute: Array<{
      masterProductId: string
      qtyUnit: string
      scrapFactor: string
      seq: number
    }>
  }>
  recipePackaging: Array<{
    productId: string
    warehouseTypeIds: number[]
    packagingDetail: Array<{
      masterProductId: string
      qty: string
      scrapFactor: string
      substitute: Array<{
        masterProductId: string
        qty: string
        scrapFactor: string
        seq: number
      }>
    }>
  }>
}

export interface IPropsGetListStockLocation {
  search: string
}

export type IListStockLocation = {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type IApiStockListResponse = {
  data: { data: Array<IListStockLocation> }
}

export type IDeleteRecipe = {
  recipeId: string
}

export type IRecipeSubtitute = {
  masterProductId: number
  productCode: string
  productName: string
  qtyUnit: string
  unitOfMeasure: string
  scrapFactor: string
  seq: number
  recipeUOM: string
}

export type IRecipeDetailObject = {
  masterProductId: number
  productCode: string
  productName: string
  qtyUnit: string
  unitOfMeasure: string
  scrapFactor: string
  recipeUOM: string
  substitute: IRecipeSubtitute[]
}

export type IRecipeDetailPackagingObject = {
  masterProductId: number
  productCode: string
  productName: string
  qtyUnit: string
  qty: string | ''
  unitOfMeasure: string
  scrapFactor: string
  recipeUOM: string
  substitute: IRecipeSubtitutePackaging[]
}

export type IRecipeSubtitutePackaging = {
  masterProductId: number
  productCode: string
  productName: string
  qtyUnit: string
  qty: string | ''
  unitOfMeasure: string
  scrapFactor: string
  seq: number
  recipeUOM: string
}

export type IRecipePackaging = {
  productId: number
  unitOfMeasureName: string
  warehouseTypeIds: []
  warehouseTypes: any[]
  packagingDetail: IRecipeDetailPackagingObject[]
}

export type IApiDetailRecipeResponse = {
  data: {
    data: {
      recipeId: string
      masterProductId: number
      productCode: string
      productName: string
      deductWarehouseTypeId: number
      deductWarehouseTypeName: string
      isBackflush: boolean
      yield: number
      yieldUom: string
      recipeDetail: IRecipeDetailObject[]
      recipePackaging: IRecipePackaging[]
    }
  }
}

export interface IPropsGetProduct {
  isMaterial: boolean
  search?: string
}

export interface IDeleteRecipeMultiple {
  recipeIdList: Array<{
    recipeId: string
    recipeProductIdList: Array<{
      recipeProductId: string
    }>
  }>
}

export interface ISelectedRecipe {
  recipeId: string
  recipeProductId: string
}

export type ITypesDelete = {
  index: number
  productId: number
  uom: string
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type IPropsGetListProduct = {
  isMenu?: boolean
  search?: string
  sites?: string
  source?: string
}

export type IApiGetListProductResponse = {
  data: Array<{
    masterProductId: number
    productCode: string
    productName: string
    qtyUnit: number
    unitOfMeasure: string
    recipeUOM: string
  }>
}

export type IListProduct = IApiGetListProductResponse['data'][number]
