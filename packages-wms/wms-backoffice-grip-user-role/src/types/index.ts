export interface IPropsListUserRole {
  limit: number
  orderBy: string
  pageIndex: number
  sortBy: string
  name?: string
  status?: string
}

export type IListUserRole = {
  id: string
  name: string
  isActive: boolean
  roleAccesses: Array<{
    id: string
    roleId: string
    roleName: string
    accessId: string
    accessName: string
    isView: boolean
    isManage: boolean
    createdAt: string
    createdBy: null
    updatedAt: null
    updatedBy: null
  }>
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListUserRole>
}

export interface IPropsAddUserRole {
  name: string
  isActive: boolean
  roleAccesses: Array<{
    accessId: string
    isView: boolean
    isManage: boolean
  }>
}

export interface IPropsUpdateUserRole {
  id: string
  name: string
  isActive: boolean
  roleAccesses: Array<{
    accessId: string
    isView: boolean
    isManage: boolean
  }>
}

export type IApiAccessListResponse = {
  data: Array<{
    id: string
    code: string
    name: string
    createdAt: string
    createdBy: string
    updatedAt: string
    updatedBy: string | null
    isActive: boolean
  }>
}

export type IListAccess = IApiAccessListResponse['data'][0]

export type IApiDetailUserRoleResponse = {
  data: {
    id: string
    name: string
    isActive: boolean
    roleAccesses: Array<{
      id: string
      roleId: string
      roleName: string
      accessId: string
      accessName: string
      isView: boolean
      isManage: boolean
      createdAt: string
      createdBy: string | null
      updatedAt: string | null
      updatedBy: string | null
    }>
    createdAt: string
    createdBy: string | null
    updatedAt: string | null
    updatedBy: string | null
  }
}
