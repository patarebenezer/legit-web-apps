import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListTransferRecapReport = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createDateFrom?: string | null
  createDateTo?: string | null
  deliveryFrom?: string | null
  deliveryTo?: string | null
  transferOutCode?: string | null
  code?: string | null
  name?: string | null
  transferOutStatus?: string | null
  transferRequestCode?: string | null
  destination?: number | null
  origin?: number | null
  transferRequestStatus?: string | null
}

export type IPropsExportFile = {
  createDateFrom?: string | null
  createDateTo?: string | null
  deliveryFrom?: string | null
  deliveryTo?: string | null
  transferOutCode?: string | null
  code?: string | null
  name?: string | null
  transferOutStatus?: string | null
  transferRequestCode?: string | null
  destination?: number | null
  origin?: number | null
  transferRequestStatus?: string | null
}

export type IListDataTable = {
  createDate: string
  deliveryDate: string
  origin: string
  destination: string
  transferRequestCode: string
  transferOutCode: string
  code: string
  name: string
  request: number
  shipped: number
  received: number
  unitOfMeasureName: string
  transferRequestStatus: string
  transferOutStatus: string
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
  createdDate: [Dayjs | null, Dayjs | null]
  deliveryDate: [Dayjs | null, Dayjs | null]
  warehouseDestination: IListLocationWarehouse | null
  warehouseOrigin: IListLocationWarehouse | null
  item: IListItem | null
  toStatus: ITypesStatus | null
  trStatus: ITypesStatus | null
  trNumber: string
  toNumber: string
}
