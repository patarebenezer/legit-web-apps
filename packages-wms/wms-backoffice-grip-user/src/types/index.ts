export interface IPropsListUserWms {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  userCode: string | null
  userFullName: string | null
  warehouse: string | null
  roleId: number | null
  status: string | null
}

export type IListUser = {
  userId: string
  userCode: string
  userFullName: string
  email: string
  roleId: string | null
  roleName: string | null
  warehouseId: number
  warehouseCode: string
  warehouseName: string
  isActive: boolean
  status: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListUser[]
}

export type IApiRoleListResponse = {
  data: Array<{
    id: string
    name: string
    createdAt: string
    createdBy: string | null
    updatedAt: string | null
    updatedBy: string | null
  }>
}

export type IListRole = IApiRoleListResponse['data'][0]

export type IApiMasterWarehouseListResponse = {
  data: Array<{
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    persona: string
  }>
}

export type IListMasterWarehouse = IApiMasterWarehouseListResponse['data'][0]

export type IPropsAddUser = {
  userCode: string
  userFullName: string
  password: string
  email: string
  roleId: string
  role: string
  warehouseId: number
  warehouseCode: string
  warehouseName: string
  persona: string
  warehouses: number[]
  phoneNumber: string
  departments: string[] | null
}

export type IPropsUpdateUser = Omit<IPropsAddUser, 'password'> & {
  password?: string
  isActive: boolean
}

export type IApiDetailUserResponse = {
  data: {
    userId: string
    userCode: string
    userFullName: string
    email: string
    roleId: string
    roleName: string
    role: string
    warehouseId: number
    warehouseCode: string
    warehouseName: string
    isActive: boolean
    status: string
    warehouses: number[] | null
    phoneNumber: string
    departments: string[] | null
  }
}

export type IApiPersonaListResponse = {
  data: Array<{
    persona: string
    warehouses: Array<{
      id: number
      code: string
      name: string
    }>
  }>
}

export type IListPersona = IApiPersonaListResponse['data'][0]

export type IDepartementType = {
  code: string
  id: string
  name: string
}

export type IApiDepartementListResponse = {
  data: IDepartementType[]
}
