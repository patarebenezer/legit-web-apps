import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListInventoryAgingReport = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  productCode?: string | null
  productName?: string | null
  masterWarehouseId?: number | null
  sites?: string
}

export type IPropsExportFile = {
  productCode?: string | null
  productName?: string | null
  masterWarehouseId?: number | null
  sites?: string
}

export type IListDataTable = {
  productCode: string
  agingOfInventory: number
  warehouseName: string
  productName: string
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
}

export type IFormValues = {
  warehouse: IListLocationWarehouse | null
  item: IListItem | null
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}
