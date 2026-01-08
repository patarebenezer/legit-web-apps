import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListInventoryAgingReport = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  code?: string | null
  name?: string | null
  warehouse?: number | null
  sites?: string
}

export type IPropsExportFile = {
  code?: string | null
  name?: string | null
  warehouse?: number | null
  sites?: string
}

export type IListDataTable = {
  externalId: number
  warehouse: string
  code: string
  name: string
  reason: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListDataTable[]
}

export type IListInventoryAgingReport = IApiResponse['data'][0]

export type IApiWarehouseListResponse = {
  data: Array<{
    warehouseId: string
    warehouseName: string
  }>
}

export type IListWarehouse = IApiWarehouseListResponse['data'][0]

export type IPropParamsItemList = {
  search?: string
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
}

export type IFormValues = {
  warehouse: IListLocationWarehouse | null
  item: IListItem | null
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}
