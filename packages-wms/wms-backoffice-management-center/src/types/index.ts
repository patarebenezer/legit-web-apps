export interface IPropsListManagementCenter {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  managementCode?: string | null
  managementName?: string | null
}

export type IParamsExportData = {
  code?: string | null
  name?: string | null
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListManagementCenter[]
}

export type IListManagementCenter = {
  managementCenterId: string
  managementCode: string
  managementName: string
}

export type IFormInput = {
  managementCode: string
  managementName: string
}

export type IParamsUpdate = {
  managementName: string
}

export type IApiDetaiManagementCenterResponse = {
  data: IListManagementCenter
}

export type FileProp = {
  name: string
  type: string
  size: number
}
