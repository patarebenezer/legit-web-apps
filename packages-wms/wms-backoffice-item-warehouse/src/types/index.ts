export interface IPropsListItemWarehouse {
  productName?: string | null
  productCode?: string | null
  warehouseCode?: string | null
  warehouseName?: string | null
  unitOfMeasure?: string | null
  averagePrice: number
  currentSOH: number
  parStock: number
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type IListProductCode = {
  masterProductCodeId: string
  code: string
  description: string
}

export type IListItemWarehouse = {
  productCode: string
  productName: string
  qtyUnit: string
  masterWarehouseCode: string
  masterWarehouseName: string
  masterProductId: number | string
  productWarehouseId: string
  averagePrice: number
  currentSOH: number
  parStock: number
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListItemWarehouse[]
}

export type IListItemProductOption = {
  masterProductId: number | string
  productName: string
  productCode: string
  baseUOM: string | null
}
export type IApiResponseItemProduct = {
  data: { data: Array<IListItemProductOption> }
}

export type IApiResponseWarehouseData = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
}

export type IApiResponseWarehouseList = {
  data: { data: Array<IApiResponseWarehouseData> }
}
export interface IPropsAddItemWarehouse {
  masterWarehouseId?: number | null
  masterProductId?: number | null
  parStock: number
}

export type IPropsUpdateProductCode = {
  code: string | null
  description: string | null
}

export interface IPopsSearchProduct {
  search?: string
}

export interface IApiDetailItemWarehouseResponse {
  data: ITypeDataDetail
}

interface ITypeDataDetail {
  productWarehouseId: string
  productCode: string
  productName: string
  qtyUnit: string
  masterWarehouseName: string
  masterWarehouseCode: string
  masterWarehouseId: number
  masterProductId: number
  averagePrice: number
  currentSOH: number
  parStock: number
}

export type FileProp = {
  name: string
  type: string
  size: number
}
