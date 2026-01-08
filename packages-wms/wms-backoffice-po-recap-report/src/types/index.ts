import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListPORecapReport = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createDateFrom?: string | null
  createDateTo?: string | null
  etaDateFrom?: string | null
  etaDateTo?: string | null
  grDateFrom?: string | null
  grDateTo?: string | null
  grStatus?: string | null
  grNumber?: string | null
  code?: string | null
  name?: string | null
  poNumber?: string | null
  poStatus?: string | null
  prStatus?: string | null
  prNumber?: string | null
  warehouse?: number | null
  sites?: string | null
}

export type IPropsExportFile = {
  createDateFrom?: string | null
  createDateTo?: string | null
  etaDateFrom?: string | null
  etaDateTo?: string | null
  grStatus?: string | null
  grNumber?: string | null
  code?: string | null
  name?: string | null
  poNumber?: string | null
  poStatus?: string | null
  prStatus?: string | null
  prNumber?: string | null
  warehouse?: number | null
  grDateFrom?: string | null
  grDateTo?: string | null
  sites?: string | null
}

export type IListDataTable = {
  createdDate: string
  etaDate: string
  warehouse: string
  poNumber: string
  prNumber: string
  grNumber: string
  code: string
  name: string
  poQty: number
  prQty: number
  grQty: number
  poCount: number
  prCount: number
  grCount: number
  unitOfMeasureName: string
  poStatus: string
  prStatus: string
  grStatus: string
  vendorId: string
  vendorName: string
  grDate: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListDataTable[]
}

export type IListPORecapReport = IApiResponse['data'][0]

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
  key: string
  value: string
}

export type ITypesStatusGR = {
  key: string
  value: string
}

export type IFormValues = {
  createdDate: [Dayjs | null, Dayjs | null]
  etaDate: [Dayjs | null, Dayjs | null]
  grDate: [Dayjs | null, Dayjs | null]
  warehouse: IListLocationWarehouse | null
  item: IListItem | null
  prStatus: ITypesStatus | null
  grStatus: ITypesStatusGR | null
  poStatus: ITypesStatusGR | null
  poNumber: string
  prNumber: string
  grNumber: string
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}
