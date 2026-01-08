export interface IPropsListJobScaling {
  expectedQty?: string | null
  resultQty?: string | null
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

export type IListJobScaling = {
  jobScalingId: string | null
  jobOrderId: string
  jobOrderCode: string
  productId: number
  productCode: string
  productName: string
  jobOrderDate: string
  finishDate: string | null
  expectedQty: number
  resultQty: number | null
  uOM: string
  status: string
  isPickList: boolean
  isStart: boolean
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListJobScaling[]
}

export type IListJobOrderMasterProduct = {
  jobOrderMasterProductId: string
  masterProductId: number
  productName: string
  productCode: string
  reqQty: number
  pickedQty: number
  outstandingQty: number
  uOM: string
  unitPrice: number
}

export type IListJobOrderExtraMasterProduct = {
  jobScalingInventoryId: string
  masterProductId: number
  productName: string
  productCode: string
  extraQty: number
  uOM: string
}

export type IApiDetailJobScalingResponse = {
  data: {
    jobScalingId: string | null
    jobOrderId: string
    jobOrderCode: string
    productId: number
    productCode: string
    recipeId: string | null
    recipePackagingId: string | null
    uOMConversion: string | null
    baseUOM: string | null
    conversionValue: number | null
    yield: number | null
    masterWarehouseId: number
    masterWarehouseName: string
    dedicatedWarehouseTypeId: number | null
    dedicatedWarehouseName: string | null
    isStart: boolean
    productName: string
    jobOrderDate: string
    finishDate: string | null
    baseExpectedQty: number
    expectedQty: number
    resultQty: number | null
    status: string
    totalPrice: number
    additionalInfo: string | null
    jobOrderMasterProductList: IListJobOrderMasterProduct[]
    jobOrderExtraMasterProductList: IListJobOrderExtraMasterProduct[] | null
  }
}

export interface IPropsStartOrEndJobScaling {
  status: 'START' | 'END'
}

export type IApiRecommendedProductResponse<T = number> = {
  data: {
    jobScalingId: string
    jobOrderId: string
    jobOrderCode: string
    productCode: string
    productName: string
    materialId: string
    materialCode: string
    materialName: string
    baseUOM: string
    recipeUOM: string
    recipeConversionValue: number
    reqQty: number
    pickedQty: number
    outstandingQty: number
    jobOrderMasterProductList: Array<{
      productInventoryId: string
      productId: number
      productName: string
      productCode: string
      expiredDate: string
      pickQty: T
      unitOfMeasure: string
      soh: number
      conversionValue: number
    }>
  }
}

export type IListRecommendedProduct<T = number> =
  IApiRecommendedProductResponse<T>['data']['jobOrderMasterProductList'][0]

export interface IPropsPickProductJobScaling {
  jobScalingId: string
  productInventoryList: Array<{
    productInventoryId: string
    pickQty: string
    isExtra: boolean
    reason?: string
  }>
}

export interface IPropsAddJobOrder {}
