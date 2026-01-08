export type IPaginationState = {
  pageIndex: number
  pageSize: number
}

export type IPosUserRole = {
  name: string
  isActive: boolean
}

export type IFormUser = {
  name: string
}

export type IDetailAddListRole = {
  accessId: string
  isView: boolean
  isManage: boolean
}

export type IParamsAddListRole = {
  name: string
  roleAccesses: IDetailAddListRole[]
}

export type IParamsUpdateListRole = {
  id: string
  name: string
  roleAccesses: IDetailAddListRole[]
}

export type IParamsGetListRole = {
  limit: number
  pageIndex: number
  search: string | null
  orderBy: string
  sortBy: string
}

export type IDetailFeatures = {
  id: string
  code: string
  name: string
  createdAt?: string
  createdBy?: string
  updatedAt?: string
  updatedBy?: string
  value?: boolean
}

export type ICopySelected = {
  id: string
  name: string
}
