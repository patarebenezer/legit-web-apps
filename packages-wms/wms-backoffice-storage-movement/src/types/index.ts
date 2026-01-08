export interface TPropsStorageMovementList {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  capacity?: string
  location?: string
  rack?: string
  storage?: string
  warehouseName?: string
}

export type TListTable = {
  rack: number
  location: string
  storage: number
  warehouseName: string
  masterStorageId: string
  capacity: number
}

export interface IApiResponseLListTable {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListTable[]
}

export type TBucketList = {
  productInventoryBucketId: string
  productInventoryBucketCode: string
  qty: number
}

export type TApiResponseRackByCode = {
  rackId: string
  storageName: string
  code: string
  level: string
  capacity: number
  masterWarehouseId: number
  buckets: TBucketList[]
}

export type TDataInventory = {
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
  productConversionId: string
  location: string
  warehouseTypeId: number
  warehouseTypeLocation: string
  isRegistered: boolean
  isHasExpiredDate: boolean
  qtyRequest: number
  qtyPicked: number
  qtyAvailable: number
  productInventoryBucketId: string
}

export type TApiInventoryResponse = {
  data: TDataInventory
}

export type TRegisterBasket = {
  rackId: string
  productInventoryBucketId: string
}

export type TMoveBasket = {
  originRackId: string
  destinationRackId: string
  productInventoryBucketId: string
}
