import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListJobRecapitulation = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createdDateEnd?: string
  createdDateStart?: string
  finishDateEnd?: string
  finishDateStart?: string
  itemCode?: any
  itemName?: string
  joNumber?: string
  joStatus?: string
  warehouse?: string
  sites?: string
}

export type IPropsExportFile = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  sites?: string
}

export interface IApiResponse {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Datum[]
}

interface Datum {
  joNumber: string
  itemName: string
  resultQty?: any
  uom: string
  createdDate: string
  joStatus: string
  itemCode: string
  expectedQty: number
  finishDate?: any
  warehouse: string
  unitCost: number | null
  totalPrice: number | null
}

export type IListJobRecapitulation = IApiResponse['data'][number]

export interface IApiWarehouseListResponse {
  data: Datum[]
}

interface Datum {
  masterWarehouseId: string
  masterWarehouseCode: string
  masterWarehouseName: string
  persona: string
}

export type IListWarehouse = IApiWarehouseListResponse['data'][number]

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

export type IListItem = IApiItemListResponse['data'][number]

export type IListStatus = {
  id: string
  name: string
  value: string
}

export type IFormValues = {
  createDate: [Dayjs | null, Dayjs | null]
  finishDate: [Dayjs | null, Dayjs | null]
  warehouse: IListWarehouse | null
  jobOrderStatus: IListStatus | null
  item: IListItem | null
  jobOrderCode: string | null
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}
