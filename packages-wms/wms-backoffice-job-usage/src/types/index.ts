import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListJobUsage = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createdDateStart?: string
  createdDateEnd?: string
  finishDateStart?: string
  finishDateEnd?: string
  itemCode?: string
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
  createdDateStart?: string
  createdDateEnd?: string
  finishDateStart?: string
  finishDateEnd?: string
  itemCode?: string
  itemName?: string
  joNumber?: string
  joStatus?: string
  warehouse?: string
  sites?: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    createdDate: string | null
    finishDate: string | null
    warehouse: string | null
    joNumber: string | null
    itemCode: string | null
    itemName: string | null
    uomItem: string | null
    expectedQty: number | null
    resultQty: number | null
    materialCode: string | null
    materialName: string | null
    qtyBom: number | null
    qtyScaling: number | null
    qtyExtra: number | null
    reason: string | null
    uomMaterial: string | null
    joStatus: string | null
    unitCost: number
    totalPrice: number
  }>
}

export type IListJobUsage = IApiResponse['data'][number]

export type IApiWarehouseListResponse = {
  data: Array<{
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    persona: 'WAREHOUSE' | 'OUTLET'
  }>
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
  name: string
  value: string
}

export type IFormValues = {
  createdDate: [Dayjs | null, Dayjs | null]
  finishDate: [Dayjs | null, Dayjs | null]
  warehouse: IListWarehouse | null
  item: IListItem | null
  jobOrderCode: string | null
  jobOrderStatus: IListStatus | null
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}
