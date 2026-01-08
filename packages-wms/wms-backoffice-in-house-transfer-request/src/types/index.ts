import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface ITableProps {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  code?: string | null
  status?: string | null
  transferDate?: string | null
  warehouseFrom?: string | null
  warehouseName?: string | null
  warehouseTo?: string | null
  sites?: string
}

export interface IPopsSearchProduct {
  code?: string
  name?: string
  isMenu?: boolean
  sites?: string
  firstMasterWarehouse?: number | null
}

export type IApiResponseGenerateCode = {
  data: {
    code: string
  }
}

export type IListMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  persona: string
  isMaintainExpiredDate: boolean
}

export type IApiMasterWarehouseResponse = {
  data: IListMasterWarehouse[]
}

export type IListLocationWarehouse = {
  warehouseId: number
  warehouseName: string
  warehouseLocation: string
  warehouseLocationName: string
  warehouseTypeId: number
}

export type IApiLocationWarehouseResponse = {
  data: IListLocationWarehouse[]
}

export type IListInHouseTransferRequest = {
  transferInhouseRequestId: string
  transferInhouseCode: string
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  warehouseLocationFromId: number
  warehouseLocationFromName: string
  warehouseLocationToId: number
  warehouseLocationToName: string
  transferDate: string
  additionalInfo: string
  status: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListInHouseTransferRequest>
}

export type IListProduct = {
  productId: number
  productName: string
  productCode: string
  baseUOM: string
  masterProductId: number
}

export type IApiProductResponse = {
  data: IListProduct[]
}

export type IListProductDetail = {
  transferInhouseRequestProductId: string
  masterProductId: number
  masterProductCode: string
  masterProductName: string
  transferQty: number
  unifOfMeasure: string
}

export type IDataDetail = {
  transferInhouseRequestId: string
  transferInhouseCode: string
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  warehouseLocationFromId: number
  warehouseLocationFromName: string
  warehouseLocationToId: number
  warehouseLocationToName: string
  transferDate: string
  additionalInfo: string
  status: string
  products: IListProductDetail[]
}

export type IApiDetailInHouseTransferResponse = {
  data: {
    data: IDataDetail
  }
}

export type IOptionLocationFrom = {
  warehouseLocationFromId: number
  warehouseLocationFromName: string
}

export type IOptionLocationTo = {
  warehouseLocationToId: number
  warehouseLocationToName: string
}

export type IFormDetail = {
  transferInhouseRequestId: string
  transferInhouseCode: string
  transferDate: string
  additionalInfo: string
  status: string
  masterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
  }
  warehouseLocationFrom: IOptionLocationFrom | null
  warehouseLocationTo: IOptionLocationTo | null
  products: IListProductDetail[]
}

export interface IParamsSubmit {
  transferInhouseRequestId: string | null
  transferInhouseCode: string | null
  warehouseLocationFromId: string | null
  warehouseLocationToId: string | null
  transferDate: string | null
  additionalInfo: string | null
  products: Array<{
    masterProductId: string | number | null
    transferQty: string | number | null
  }>
}

export type TParamsGetWarehouse = {
  sites?: string
  search: string
}

export type TParamsGetListStockLocation = {
  search?: string | null
  masterWarehouseId?: number | null
}
