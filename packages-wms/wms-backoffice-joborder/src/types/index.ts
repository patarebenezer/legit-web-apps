import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListJobOrder {
  expectedQty?: string | null
  finishDate?: string | null
  isPickList?: string | null
  jobOrderCode?: string | null
  jobOrderDate?: string | null
  productCode?: string | null
  productName?: string | null
  status?: string | null
  unitOfMeasure?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type IListJobOrder = {
  jobOrderId: string
  jobOrderCode: string
  productId: number
  productCode: string
  productName: string
  jobOrderDate: string
  finishDate: string | null
  expectedQty: number
  uOM: string | null
  status: string
  isPickList: boolean
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListJobOrder>
}

export type IPropsAddJobOrder = {
  jobOrderId?: string | null
  productId: string | null
  recipeId: string | null
  recipePackagingId: string | null
  unitOfMeasureId: string | null
  jobOrderDate: string | null
  additionalInfo: string | null
  expectedQty: string | null
  yield: string | null
  dedicatedWarehouseTypeId: string | null
  jobOrderMasterProductList: Array<{
    masterProductId: string | null
    reqQty: string | null
    uOM: string | null
    substituteList: Array<{
      masterProductId: string | null
      reqQty: string | null
      uOM: string | null
      seq: string | null
    }>
  }>
}

export type TApiAddJobOrderResponse = {
  data: {
    jobOrderId: string
    jobOrderCode: string
    masterWarehouseId: number
    masterWarehouseName: string
    user: string
  }
}

export type IApiDetailJobOrderResponse = {
  data: {
    jobOrderId: string
    jobOrderCode: string
    jobOrderQRCode: string
    masterWarehouseId: number
    masterWarehouseName: string
    productId: number
    recipeId: string
    recipePackagingId: string
    uOMConversion: string
    conversionValue: number
    yield: number
    dedicatedWarehouseTypeId: number
    dedicatedWarehouseName: string
    productName: string
    jobOrderDate: string
    finishDate: string | null
    expectedQty: number
    baseUOM: string
    baseExpectedQty: number
    resultQty: number | null
    uOM: string | null
    status: string
    isPickList: boolean
    additionalInfo: string
    jobPickListCode: string
    nameUser: string
    jobOrderMasterProductList: Array<{
      jobOrderMasterProductId: string
      productId: number
      productName: string
      productCode: string
      reqQty: number
      uOM: string
      seq: number | null
      substituteList: Array<{
        jobOrderMasterProductId: string
        productId: number
        productName: string
        productCode: string
        reqQty: number
        uOM: string
        seq: number
      }>
    }>
  }
}

export interface IPropsListRecipe {
  search?: string
  sites?: string
}

export type IListWarehouse = {
  warehouseTypeId: number
  warehouseTypeName: string
}

export type IListUOM = {
  recipePackagingId: string
  productId: number
  unitOfMeasureName: string
  unitOfMeasureId?: string
  conversionValue?: number
  warehouseTypes: Array<IListWarehouse>
}

export type IListRecipe = {
  recipeId: string
  productCode: string
  productName: string
  yield: number
  baseUOM: string
  recipePackaging: Array<IListUOM>
}

export type IApiRecipeListResponse = {
  data: Array<IListRecipe>
}

export type IListRecipeDetail = {
  recipeProductId: string
  masterProductId: number
  productCode: string
  productName: string
  recipeQty: number
  soh: number
  unitOfMeasure: string
  substitute: Array<{
    recipeProductId: string
    masterProductId: number
    productCode: string
    productName: string
    recipeQty: number
    soh: number
    unitOfMeasure: string
    seq: number
  }>
}

export type IListRecipePackaging = {
  recipePackagingId: string
  packagingDetail: Array<{
    recipePackagingProductId: string
    masterProductId: number
    productCode: string
    productName: string
    recipeQty: number
    soh: number
    unitOfMeasure: string
    substitute: Array<{
      recipePackagingProductId: string
      masterProductId: number
      productCode: string
      productName: string
      recipeQty: number | null
      soh: number
      unitOfMeasure: string
      seq: number
    }>
  }>
}

export type IApiRecipeDetailResponse = {
  data: {
    recipeDetail: Array<IListRecipeDetail>
    recipePackaging: Array<IListRecipePackaging>
  }
}

export interface IDetailJobOrderFormInput {}

export interface IAddJobOrderFormInput {
  isMoreThanSoh: boolean
  jobOrderId: string | null
  warehouse: string | null
  username: string | null
  item: IListRecipe | null
  uom: IListUOM | null
  dedicatedLocation: IListWarehouse | null
  jobOrderCode: string | null
  jobOrderQRCode: string | null
  jobOrderDate: string | null
  qtyUomBase?: number | string
  qtyUomConversion?: number | string
  additionalInfo: string | null
  recipeDetailFormValue: Array<{
    productCode?: string | null
    productName?: string | null
    masterProductId: number | null
    recipeQty?: number | null
    recipeConversionValue: number | null
    reqQty: number | null
    soh?: number | null
    uOM: string | null
    substitute: Array<{
      productCode?: string | null
      productName?: string | null
      masterProductId: number | null
      recipeQty?: number | null
      recipeConversionValue: number | null
      reqQty: number | null
      soh?: number | null
      uOM: string | null
      seq: number | null
    }>
  }>
  packagingDetail: Array<{
    productCode?: string | null
    productName?: string | null
    masterProductId: number | null
    recipeQty?: number | null
    recipeConversionValue: number | null
    reqQty: number | null
    soh?: number | null
    uOM: string | null
    substitute: Array<{
      productCode?: string | null
      productName?: string | null
      masterProductId: number | null
      recipeQty?: number | null
      recipeConversionValue: number | null
      reqQty: number | null
      soh?: number | null
      uOM: string | null
      seq: number | null
    }>
  }>
}

export interface IUpdateJobOrderFormInput {
  jobOrderId: string | null
  jobOrderCode: string | null
  item: IListRecipe | null
  uom: IListUOM | null
  dedicatedLocation: IListWarehouse | null
  jobOrderDate: string | null
  qtyUomBase?: number | string
  qtyUomConversion?: number | string
  additionalInfo: string | null
  recipeDetailFormValue: Array<{
    productCode?: string | null
    productName?: string | null
    masterProductId: number | null
    recipeQty?: number | null
    recipeConversionValue: number | null
    reqQty: number | null
    soh?: number | null
    uOM: string | null
    substitute: Array<{
      productCode?: string | null
      productName?: string | null
      masterProductId: number | null
      recipeQty?: number | null
      recipeConversionValue: number | null
      reqQty: number | null
      soh?: number | null
      uOM: string | null
      seq: number | null
    }>
  }>
  packagingDetail: Array<{
    productCode?: string | null
    productName?: string | null
    masterProductId: number | null
    recipeQty?: number | null
    recipeConversionValue: number | null
    reqQty: number | null
    soh?: number | null
    uOM: string | null
    substitute: Array<{
      productCode?: string | null
      productName?: string | null
      masterProductId: number | null
      recipeQty?: number | null
      recipeConversionValue: number | null
      reqQty: number | null
      soh?: number | null
      uOM: string | null
      seq: number | null
    }>
  }>
}

export interface IPropsAddJobPickList {
  jobOrderIdList: Array<{
    jobOrderId: string
  }>
}

export type IApiPrintJobOrderResponse = {
  data: {
    jobOrderId: string
    jobOrderCode: string
    jobOrderQRCode: string
    masterWarehouseId: number
    masterWarehouseName: string
    productId: number
    recipeId: string
    recipePackagingId: string
    uOMConversion: string
    conversionValue: number
    yield: number
    dedicatedWarehouseTypeId: number
    dedicatedWarehouseName: string
    productName: string
    jobOrderDate: string
    finishDate: string
    expectedQty: number
    baseUOM: string
    baseExpectedQty: number
    resultQty: number
    status: string
    isPickList: boolean
    additionalInfo: string
    jobPickListCode: string
    nameUser: string
    jobOrderMasterProductList: Array<{
      jobOrderMasterProductId: string
      masterProductId: number
      productName: string
      productCode: string
      reqQty: number
      uOM: string
      seq: number
      substituteList: any[]
    }>
  }
}
