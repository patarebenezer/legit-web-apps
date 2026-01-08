import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListTransferRequest {
  deliveryDateStart?: Date | null
  deliveryDateEnd?: Date | null
  originMasterWarehouseName?: string | null
  destinationMasterWarehouseName?: string | null
  notes?: string | null
  transferRequestCode?: string | null
  transferRequestStatus?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  sites?: string
}

export type IParamsExport = {
  deliveryDateStart?: Date | null
  deliveryDateEnd?: Date | null
  originMasterWarehouseName?: string | null
  destinationMasterWarehouseName?: string | null
  notes?: string | null
  transferRequestCode?: string | null
  transferRequestStatus?: string | null
}

export type IListTransferRequest = {
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  destinationMasterWarehouseName: string
  notes: string | null
  transferRequestStatus: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListTransferRequest>
}

export interface IPropsAddTransferRequest {
  sites?: string
  deliveryDate: string | null
  originMasterWarehouseId: number | null
  destinationMasterWarehouseId: number | null
  notes: string | null
  transferRequestCode: string | null
  transferRequestId?: string | null
  productList: Array<{
    productId: number
    productCode: string
    productName: string
    qty: number
    unitOfMeasure: string
    baseUnitOfMeasure: string
    qtyBaseUnitOfMeasure: number
    conversionValue: number
    masterProductId: number
  }>
}

export interface IPropsUpdateTransferRequest {
  deliveryDate: string | null
  originMasterWarehouseId: number | null
  destinationMasterWarehouseId: number | null
  notes: string | null
  transferRequestCode: string | null
  productList: Array<{
    productId: number
    productCode: string
    productName: string
    qty: number
    unitOfMeasure: string
    baseUnitOfMeasure: string
    qtyBaseUnitOfMeasure: number
  }>
}

export type IApiDetailTransferRequestResponse = {
  data: {
    transferRequestId: string
    transferRequestCode: string
    deliveryDate: string
    originMasterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
    }
    destinationMasterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
    }
    notes: string
    transferRequestStatus: string
    notesDate: string | null
    notesBy: string | null
    productList: Array<{
      productId: number
      productCode: string
      productName: string
      qty: number
      unitOfMeasure: string
      baseUnitOfMeasure: string
      qtyBaseUnitOfMeasure: number
      conversionValue: number
      masterProductId: number
      isWithdraw: boolean
    }>
  }
}

export type IListMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
}

export type IApiMasterWarehouseResponse = {
  data: IListMasterWarehouse[]
}

export interface IPropsListProduct {
  code?: string
  name?: string
  sites?: string
  firstMasterWarehouse?: number | null
  secondMasterWarehouse?: number | null
}

export type IListProduct = {
  productId: number
  productName: string
  productCode: string
  baseUOM: string
  masterProductId: number
}

export type IApiProductResponse = {
  data: IListProduct[]
}

export interface IPropsListUOM {
  itemId?: number | null
  uOMLevel?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  isTransferUOM: boolean
}

export type IListUOM = {
  productId: number
  masterProductId?: number | null
  productName?: string | null
  productType?: null
  unitOfMeasureId?: null
  unitOfMeasureName: string
  uOMLevel?: number | null
  isPurchasedUOM?: boolean | null
  conversionValue: number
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

export type IApiTransferRequestCodeResponse = {
  data: {
    transferRequestCode: string
  }
}

export interface IPropsGetListFilterStatuses {
  code: string
}

export type IListFilterStatus = {
  generalVariableId: string
  code: string
  value: string
  description: string
}

export type IApiFilterStatuses = {
  data: IListFilterStatus[]
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type IPropsGetListWarehouses = {
  search?: string
  sites?: string
}

export type TParamsGetListMasterWarehouseForDestination = {
  sites?: string
  search: string
}
