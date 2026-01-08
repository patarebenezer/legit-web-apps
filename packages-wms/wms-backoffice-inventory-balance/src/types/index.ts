import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListInventoryBalance = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  code?: string
  name?: string
  warehouse?: string
  date?: string
  sites?: string
}

export type IPropsExportFile = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  sites?: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    warehouse: string
    code: string
    name: string
    location: string
    expiredDate: string
    bucketCode: string
    qty: number
    unitOfMeasureName: string
    unitCost: number
    totalCost: number
  }>
}

export type IListInventoryBalance = IApiResponse['data'][0]

export interface IApiWarehouseListResponse {
  data: Datum[]
}
interface Datum {
  masterWarehouseId: string
  masterWarehouseCode: string
  masterWarehouseName: string
  persona: string
}

export type IListWarehouse = IApiWarehouseListResponse['data'][0]

export type IPropParamsItemList = {
  code: string
  name: string
  sites?: string
}

export type IApiItemListResponse = {
  data: Array<{
    productId: number
    productName: string
    productCode: string
    baseUOM: string
    masterProductId: number
  }>
}

export type IListItem = IApiItemListResponse['data'][0]

export type IFormValues = {
  warehouse: IListWarehouse | null
  date: Dayjs | null
  item: IListItem | null
}

export type TParamsGetListWarehouse = {
  sites?: string
  search?: string
}
