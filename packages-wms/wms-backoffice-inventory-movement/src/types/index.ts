import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IPropsListInventoryMovement = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createdDateStart?: string
  createdDateEnd?: string
  itemCode?: string
  warehouseCode?: string
  brand?: string
  sites?: string
}

export type IPropsExportFile = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  createdDateStart?: string
  createdDateEnd?: string
  itemCode?: string
  itemName?: string
  warehouseCode?: string
  warehouseName?: string
  brand?: string
  sites?: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    warehouseCode: string | null
    warehouseName: string | null
    itemCode: string | null
    itemName: string | null
    uom: string | null
    qtyBeginning: number | null
    valueBeginning: number | null
    qtyGoodsReceive: number | null
    valueGoodsReceive: number | null
    qtyProdIn: number | null
    valueProdIn: number | null
    qtyProdOut: number | null
    valueProdOut: number | null
    qtyTransferIn: number | null
    valueTransferIn: number | null
    qtyTransferOut: number | null
    valueTransferOut: number | null
    qtySalesOut: number | null
    valueSalesOut: number | null
    qtyMiscIn: number | null
    valueMiscIn: number | null
    qtyMiscOut: number | null
    valueMiscOut: number | null
    qtyCycleCount: number | null
    valueCycleCount: number | null
    qtyVariance: number | null
    valueVariance: number | null
    brand: string
  }>
}

export type IListInventoryMovement = IApiResponse['data'][0]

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
  createdDate: [Dayjs | null, Dayjs | null]
  warehouse: IListWarehouse | null
  item: IListItem | null
  brand: TListBrand | null
}

export type TParamsGetListWarehouse = {
  search?: string
  sites?: string
}

export type TListBrand = {
  brandId: string
  brandCode: string
  brandName: string
  sitesId: string
  sitesCode: string
  sitesName: string
}

export type TApiBrandResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListBrand[]
}
