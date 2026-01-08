import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListStockVariance {
  limit?: number
  pageIndex?: number
  orderBy?: string
  sortBy?: string
  date?: string
  inventoryAdjustmentNumber?: string
  status?: string
  warehouseName?: string
  type?: string
  sites?: string
  brand?: string
}

export type IApiResponseList = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<ITypeListInventoryAdjustment>
}

export type ITypeListInventoryAdjustment = {
  inventoryAdjustmentId: string
  inventoryAdjustmentNumber: string
  date: string
  warehouseName: string
  status: string
  statusDate: string
  submitDate: string
  type: string
  brand: string
}

export type IApiResponseDetail = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<ITypeInventoriesDetail>
  warehouse: TListMasterWarehouse
  date: string
  remarks: string
  status: string
  totalValueVariance: number
  persona: string
  isHasExpiredDate: boolean
  inventoryAdjustmentNumber: string
  valueCounted: { min: number; max: number }
  valueStock: { min: number; max: number }
  valueVariance: { min: number; max: number }
  price: { min: number; max: number }
}

export type TListMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  persona: string
  isMaintainExpiredDate: boolean
}

export type ITypeInventoriesDetail = {
  inventoryAdjustmentProductInventoryId: string
  productCode: string
  productName: string
  location: string
  bucketCode: string
  expiredDate: string
  isVariance: boolean
  qtyBefore: number
  qtyAfter: number
  qtyVariance: number
  unitOfMeasureName: string
  valueCounted: number
  valueStock: number
  valueVariance: number
  price: number
  isWithdraw: boolean
  withdrawAt: string | null
  withdrawByName: string | null
  storage: string
}

export type IParamsWithdraw = {
  inventoryAdjustmentProductInventoryList: string[]
}

export type TPropsDetail = {
  limit?: number
  pageIndex?: number
  orderBy?: string
  sortBy?: string
  expiredDate?: string
  itemCode?: string
  itemName?: string
  location?: string
  price?: string
  qtyAfter?: string
  qtyBefore?: string
  qtyVariance?: string
  unitOfMeasureName?: string
  valueCounted?: string
  valueStock?: string
  valueVariance?: string
  bucketCode?: string
  storage?: string
  priceEnd?: number
  priceStart?: number
  valueCountedEnd?: number
  valueCountedStart?: number
  valueStockStart?: number
  valueStockEnd?: number
  valueVarianceStart?: number
  valueVarianceEnd?: number
}

export type TParamsCheckbox = {
  data: string[]
}
