export type IApiActiveJobPickListResponse = {
  data: {
    jobPickListId: string
    jobPickListUserId: string | null
  }
}

export type IApiDetailJobPickListResponse = {
  data: {
    jobPickListId: string
    jobPickListCode: string
    masterWarehouseId: number
    masterWarehouseName: string
    status: string
    createdDate: string
    jOReferences: Array<{
      jobOrderId: string
      jobOrderCode: string
      isActive: boolean
    }>
    jobPickListMasterProductList: Array<{
      productInventoryId: string
      productId: number
      productName: string
      productCode: string
      location: string
      expiredDate: string
      unitOfMeasure: string
      reqQty: number
      pickedQty: number
      availableQty: number
      pickQty: number
      storage: string
    }>
  }
}

export type IListMasterProduct = IApiDetailJobPickListResponse['data']['jobPickListMasterProductList'][0]

export interface IPropsGetDetailJobPickList {
  jobPickListId: string
  jobPickListUserId: string
  jobOrderIds: string[]
}

export interface IPropsStartOrEndJobPickList {
  status: 'START' | 'END'
  jOReferences: string[]
}

export type IApiStartOrEndJobPickListResponse = {
  data: {
    jobPickListUserId: string
  }
}

export type IApiInventoryResponse = {
  data: {
    productInventoryId: string
    productId: number
    type: string
    productionDate: string
    expiredDate: string
    qtyUnit: string
    productionCode: string
    productionUniqueCode: string
    productName: string
    productCode: string
    masterProductName: string
    unitOfMeasure: string
    qty: number
    batch: number
    productConversionId: string | null
    location: string
    warehouseTypeLocation: string
    isRegistered: boolean | null
    isHasExpiredDate: boolean | null
    qtyRequest: number | null
    qtyPicked: number | null
    qtyAvailable: number | null
  }
}

export interface IPropsPickProductJobPickList {
  jobPickListUserId: string
  productInventoryId: string
  pickQty: string
}

export type TParamsGetProductByBasketCode = {
  basketCode: string
  masterWarehouseId?: number
}
