export interface IPropsListStockLocation {
  limit: number
  pageIndex: number
  location?: string
  name?: string
  orderBy?: string
  sortBy?: string
}

export type IListStockLocation = {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type IApiResponse = {
  data: Array<IListStockLocation>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddStockLocation {
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type IData = {
  warehouseTypeLocation: string
  warehouseTypeName: string
  warehouseTypeId: number
}

export type IPropsUpdateStockLocation = {
  warehouseTypeLocation: string
  warehouseTypeName: string
  warehouseTypeId: number
}

export type IParamsExportData = {
  location?: string | null
  name?: string | null
}

export type FileProp = {
  name: string
  type: string
  size: number
}
