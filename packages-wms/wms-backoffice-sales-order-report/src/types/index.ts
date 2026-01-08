import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListSalesOrderReport = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createdDateEnd?: string | null
  createdDateStart?: string | null
  etaDateEnd?: string | null
  etaDateStart?: string | null
  shippingDateEnd?: string | null
  shippingDateStart?: string | null
  customer?: string | null
  itemCode?: string | null
  itemName?: string | null
  soNumber?: string | null
  soStatus?: string | null
  warehouse?: string | null
  sites?: string
}

export type IApiCustomerResponse = {
  data: IListCustomer[]
}

export type IListCustomer = {
  customerId: string
  code: string
  name: string
  address: string
}

export type IPropsExportFile = {
  createdDateEnd?: string | null
  createdDateStart?: string | null
  etaDateEnd?: string | null
  shippingDateEnd?: string | null
  shippingDateStart?: string | null
  etaDateStart?: string | null
  customer?: string | null
  itemCode?: string | null
  itemName?: string | null
  soNumber?: string | null
  soStatus?: string | null
  warehouse?: string | null
  sites?: string
}

export type IListDataTable = {
  qtyShip: number
  qtyReturn: number
  itemName: string
  uom: string
  createdDate: string
  soStatus: string
  qtyReq: number
  itemCode: string
  warehouse: string
  soNumber: string
  etaDate: string
  customer: string
  shippingDate: string
  qtyActualShip: number
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListDataTable[]
}

export type IListSalesOrderReport = IApiResponse['data'][0]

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
  createdDate: [Dayjs | null, Dayjs | null]
  etaDate: [Dayjs | null, Dayjs | null]
  shippingDate: [Dayjs | null, Dayjs | null]
  warehouse: IListLocationWarehouse | null
  item: IListItem | null
  soStatus: ITypesStatus | null
  customer: IListCustomer | null
  soNumber: string
}

export interface IPropsListCustomer {
  limit: number
  pageIndex: number
  orderBy?: string | null
  sortBy?: string | null
  code?: string | null
  name?: string | null
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}
