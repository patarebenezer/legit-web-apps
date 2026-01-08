export interface IPropsListJobResult {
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

export type IListJobResult = {
  jobScalingId: string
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
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListJobResult[]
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
}

export type IListJobOrderExtraMasterProduct = {
  jobScalingInventoryId: string
  masterProductId: number
  productName: string
  productCode: string
  extraQty: number
  uOM: string
}

export type IApiDetailJobResultResponse = {
  data: {
    jobResultId: string | null
    jobScalingId: string
    jobOrderId: string
    jobOrderCode: string
    recipeId: string
    recipePackagingId: string
    productId: number
    productCode: string
    productName: string
    uOMConversion: string
    conversionValue: number
    baseUOM: string
    shelfLife: number
    masterWarehouseId: number
    masterWarehouseName: string
    jobOrderDate: string
    finishDate: string | null
    additionalInfo: string
    expectedQty: number
    resultQty: number | null
    yield: number
    status: string
    dedicatedWarehouseTypeId: number
    dedicatedWarehouseName: string
    isRegisteredToInventory: boolean
    expiredDate: string
    qtyPackage: number | null
    jobResultPickedProductList: Array<{
      productInventoryId: string
      productId: number
      productName: string
      productCode: string
      reqQty: number | null
      actualQty: number
      uOM: string
      isExtra: boolean
    }>
    jobResultPickedExtraProductList: Array<{
      productInventoryId: string
      productId: number
      productName: string
      productCode: string
      reqQty: number | null
      actualQty: number
      uOM: string
      isExtra: boolean
    }>
  }
}

export interface IPropsAddJobResult {
  jobScalingId: string
  resultQty: string
}
export interface IPropRegisterProductInvent {
  jobResultId: string
  productId: number
  qtyTotal: number
  qtyPackage: number
  productionDate: string
  expiredDate: string
  dedicatedWarehouseTypeId: number
}

export type IApiPrintJobResultResponse = {
  data: {
    type: string
    productionDate: string
    expiredDate: string
    qtyUnit: string
    productionUniqueCode: string
    shelfLifeAfterOpen: string
    qtyPrint: number
    qtyPortion: number
    qtyPortionUnit: string
    masterProductName: string
    productName: string
    masterProductCode: string
    unitOfMeasure: string
    batch: number
    productionUniqueCodeText: string
    bucketQty: number
    bucketCode: string
    bucketQRCode: string
  }
}

export type IApiScanJobOrderIdResponse = {
  jobScalingId: string
}
