import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListInHouseTransferPicklist {
  code?: string | null
  status?: string | null
  transferDate?: string | null
  warehouseFrom?: string | null
  warehouseName?: string | null
  warehouseTo?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  sites?: string
}

export type IListInHouseTransferPicklist = {
  transferInhouseRequestId: string
  transferInhouseCode: string
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  warehouseLocationFromId: number
  warehouseLocationFromName: string
  warehouseLocationToId: number
  warehouseLocationToName: string
  transferDate: string
  additionalInfo: string
  status: string
  openStatus: string
  isStart: boolean
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListInHouseTransferPicklist>
}

export type IApiDetailInHouseTransferPickListResponse = {
  data: {
    transferInhousePickListId: string
    transferInhouseRequestId: string
    transferInhouseCode: string
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    warehouseLocationFromId: number
    warehouseLocationFromName: string
    warehouseLocationToId: number
    warehouseLocationToName: string
    transferDate: string
    additionalInfo: string
    status: string
  }
}

export type IListProduct = {
  productInventoryId: string
  masterProductId: number
  productId: number
  productName: string
  productCode: string
  unitOfMeasure: string
  expiredDate: string
  bucketCode: string
  qtyRequest: number
  qtyPicked: number
  qtyAvailable: number
  qtyPick: number
  storage: string
}

export type IApiProductResponse = {
  data: IListProduct[]
}

export type IListGuidance = {
  productName: string
  productCode: string
  productExpired: string
  qty: number
  unitOfMeasure: string
  location: string
}

export type IApiGuidanceResponse = {
  data: IListGuidance[]
}

export type IApiInventoryWarehouseResponse = {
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
  }
}

export interface IPropsPickProductInHouseTransferPickList {
  productInventoryId: string
  qtyPick: string
}

export type IPropsEnd = {
  transferInhouseRequestId: string
}
