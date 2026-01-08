export interface IPropsListReason {
  limit: number
  orderBy: string
  pageIndex: number
  sortBy: string
  code?: string
  name?: string
}

export type IListReason = {
  masterReasonId: string
  code: string
  name: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListReason>
}

export type IPropsAddReason = {
  code: string
  name: string
  modules: Array<{
    masterModuleId: string
    isActive: boolean
  }>
}

export type IListModule = {
  id: string
  code: string
  name: string
  parentId: string | null
  subModules: IListModule[]
}

export type IApiListModuleResponse = {
  data: IListModule[]
}

export interface IReasonFormInput {
  code: string
  name: string
}

export type IApiDetailReasonResponse = {
  masterReasonId: string
  code: string
  name: string
  modules: Array<{
    masterReasonModuleId: string
    masterReasonId: string
    masterModuleId: string
    isActive: boolean
  }>
}

export type IParamsExportData = {
  code?: string | null
  name?: string | null
}

export type FileProp = {
  name: string
  type: string
  size: number
}
