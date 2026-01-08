import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListMaterialTransaction = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  code?: string
  dateFrom?: string
  dateTo?: string
  warehouse?: number
  type?: string
  sites?: string
}

export type IPropsExportFile = {
  code?: string
  name?: string
  dateFrom?: string
  dateTo?: string
  warehouse?: number
  type?: string
  sites?: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    transactionDate: string | null
    submitDate: string | null
    warehouse: string | null
    code: string | null
    name: string | null
    expiredDate: string | null
    type: string | null
    number: string | null
    qty: number | null
    uom: string | null
    unitCost: number | null
    transactionValue: number | null
  }>
}

export type IListMaterialTransaction = IApiResponse['data'][0]

export type IApiWarehouseListResponse = {
  data: Array<{
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    persona: 'WAREHOUSE' | 'OUTLET'
  }>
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
  date: [Dayjs | null, Dayjs | null]
  warehouse: IListWarehouse | null
  item: IListItem | null
  refType: IListRefType | null
}

export type IApiGetListRefTypeResponse = {
  data: Array<{
    key: string
    val: string
  }>
}

export type IListRefType = IApiGetListRefTypeResponse['data'][number]

export type TParamsGetListWarehouse = {
  sites?: string
  search?: string
}
