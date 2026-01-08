export type IPaginationState = {
  pageIndex: number
  pageSize: number
}

export type IRoles = {
  id: string
  name: string
}

export type IUser = {
  id: string
  name: string
  userName: string
  email: string
  createdAt: string
  createdBy: string
  updatedAt?: string
  updatedBy?: string
  isBlocked: boolean
  blockedReason?: string
  isEmailVerified: boolean
  pin: string
  roles: IRoles[]
  groups: string[]
  outlets: number[]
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

export type IParamsAddListUser = {
  name: string
  email: string
  username: string
  pin: any
  roleIds: string[]
  groups: string[]
  outlets: any[]
  isActive?: boolean
}

export type IParamsListOutlet = {
  pageSize: number
  pageIndex: number
  search: string
  isActive: boolean
}

export type IParamsUpdateListRole = {
  id: string
  name: string
  roleAccesses: IDetailAddListRole[]
}

export type IParamsGetListUser = {
  limit: number
  pageIndex: number
  search?: string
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
}

export type ICopySelected = {
  id: string
  name: string
}
