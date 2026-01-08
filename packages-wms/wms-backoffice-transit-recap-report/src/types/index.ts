import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListTransferRecapReport = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  transactionDateFrom?: string | null
  transactionDateTo?: string | null
  code?: string | null
  name?: string | null
  destination?: string | null
  origin?: string | null
  document?: string
  sites?: string
}

export type IPropsExportFile = {
  transactionDateFrom?: string | null
  transactionDateTo?: string | null
  code?: string | null
  name?: string | null
  destination?: string | null
  origin?: string | null
  document?: string
  sites?: string
}

export type IListDataTable = {
  date: string
  document: string
  ref: string
  origin: string
  destination: string
  code: string
  name: string
  expired: string
  uom: string
  qty: number
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListDataTable[]
}

export type IListTransferRecapReport = IApiResponse['data'][0]

export type IApiWarehouseListResponse = {
  data: Array<{
    warehouseId: string
    warehouseName: string
  }>
}

export type IListWarehouse = IApiWarehouseListResponse['data'][0]

export type IPropParamsItemList = {
  code: string
  name: string
  sites?: string
}

export type IApiItemListResponse = {
  data: IListItem[]
}

export type IListItem = {
  productId: number
  productName: string
  productCode: string
  baseUOM: string
  masterProductId: number
}

export type IListLocationWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  persona: string
  brandName: string
  brandCode: string
  managementName: string
  managementCode: string
  sitesName: string
  sitesCode: string
}

export type IApiLocationWarehouseResponse = {
  data: IListLocationWarehouse[]
}

export type ITypesStatus = {
  label: string
  value: string
}

export type IFormValues = {
  transactionDate: [Dayjs | null, Dayjs | null]
  warehouseDestination: IListLocationWarehouse | null
  warehouseOrigin: IListLocationWarehouse | null
  item: IListItem | null
  document: TListDoc | null
}

export type TListDoc = {
  document: string
}

export type TApiDocuments = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListDoc[]
}
