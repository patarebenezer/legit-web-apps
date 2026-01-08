export interface IPropsQueryParamsSites {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  sitesCode?: string
  sitesName?: string
}

export type IParamsExport = {
  code?: string | null
  name?: string | null
}

export interface IListSites {
  sitesId: string
  sitesCode: string
  sitesName: string
  sitesMasterWarehouseList: MasterWarehouseList[]
}

interface MasterWarehouseList {
  masterWarehouseId: number
  masterWarehouseName: string
}

export interface IFormInput {
  sitesCode: string
  sitesName: string
}

export type IPayloadAddSites = {
  sitesCode: string
  sitesName: string
  sitesMasterWarehouseList?: MasterWarehouseList[]
}

export type IListWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  persona: 'OUTLET' | 'WAREHOUSE'
}

export type IApiResponseList = {
  data: Array<IListSites>
  numberOfPages: number
  pageIndex: number
  total: number
}

export interface IApiResponseDetail {
  data: Data
}

interface Data {
  sitesId: string
  sitesCode: string
  sitesName: string
  sitesMasterWarehouseList: SitesMasterWarehouseList[]
}

interface SitesMasterWarehouseList {
  sitesMasterWarehouseId: string
  masterWarehouseId: number
  masterWarehouseName: string
}

export type FileProp = {
  name: string
  type: string
  size: number
}
