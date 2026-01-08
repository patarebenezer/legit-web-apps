export interface IPropsListWarehousePersona {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  warehousePersonaCode?: string | null
  warehousePersonaName?: string | null
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListWarehousePersona[]
}

export type IListWarehousePersona = {
  warehousePersonaId: string
  warehousePersonaCode: string
  warehousePersonaName: string
}

export type IFormInput = {
  warehousePersonaCode: string
  warehousePersonaName: string
}

export type IParamsUpdate = {
  warehousePersonaName: string
}

export type IApiDetaiWarehousePersonaResponse = {
  data: IListWarehousePersona
}

export type FileProp = {
  name: string
  type: string
  size: number
}
