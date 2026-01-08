export type IAccess = {
  id: string
  code: string
  name: string
  isActive: boolean
  createdAt: string
  createdBy: string
  updatedAt: string
  action?: string
  updatedBy: string
}

export type IPayloadAccess = {
  limit: number
  orderBy: 'name' | 'gender' | 'dob' | 'email' | 'mobilePhoneNumber' | 'createdAt'
  pageIndex: number
  search?: string
  sortBy?: 'asc' | 'desc'
  code?: string
  name?: string
  isActive?: boolean | null | string
  status?: boolean | null | string
}

export type IPayloadMutateAccess = {
  code: string
  name: string
  isActive?: boolean | null | string
}

// Role

type IRoleAccess = {
  id: string
  roleIds: string
  roleName: string
  accessId: string
  action?: string
  accessName: string
  isView: boolean
  isManage: boolean
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: string
}

export type IRole = {
  id: string
  accessId: string
  action?: string
  isActive: boolean
  roleAccesses: IRoleAccess[]
  name: string
}

export type IPayloadMutateRole = {
  name: string
  isActive: boolean | string
  roleAccesses: { accessId: string; isView: boolean; isManage: boolean }[]
}

export type UserParams = {
  limit: number
  orderBy?: 'name' | 'gender' | 'dob' | 'email' | 'mobilePhoneNumber' | 'createdAt'
  pageIndex: number
  search?: string
  roleIds?: string
  sortBy?: 'asc' | 'desc'
  status?: 'ACTIVE' | 'INACTIVE'
  userCode?: string
  mobilePhoneNumber?: string
  gender?: string
  dob?: string
  userFullName?: string
  roleName?: string
  name?: string
  warehouseId?: string
  warehouseCode?: string
  outletName?: string
}

export type CreateUserOffice = {
  userCode: string
  name: string
  password: string
  email: string
  roleIds: string
  warehouseId: number
  warehouseCode: string
  warehouseName: string
  persona?: string
  outletName: string
  mobilePhoneNumber?: string
  dob?: string
  gender?: string
  brandIds?: any
  outletIds?: any
  outletId: string
  blockedReason?: string
  isBlocked?: boolean
  emailFacebook?: string
  selectedBrandIdsV2?: Array<BrandV2Props>
  brandIdsV2?: Array<number>
  selectedOutletIdsV2?: Array<OutletV2Props>
  outletIdsV2?: Array<number>
}

export type UpdateUserOffice = CreateUserOffice & {
  isActive: boolean
}

export type BackofficeUserType = {
  id: string
  userCode: string
  name: string
  email: string
  roleIds: string
  roleName: string
  warehouseId: number
  action?: string
  mobilePhoneNumber: string
  masterWarehouseCode: string
  dob: string
  gender: string
  warehouseCode: string
  outletName: string
  outletNames: any
  outletIds: any
  brandIds: any
  brandNames: any
  masterWarehouseName: string
  isActive: boolean
  status: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

//Outlet V2
export type InquireListBrandV2Request = {
  group: string
  groups: Array<string>
  status: string
  search: string
  limit: number
  page: number
}

export type BrandV2Props = {
  brandGroup: string
  brandId: number
  brandLogo: string
  brandName: string
  createdAt: string
  createdBy: string
  deletedAt: string | null
  deletedBy: string | null
  externalId: string
  inactiveDatetime: string | null
  isActive: boolean
  isDeleted: boolean
  updatedAt: string | null
  updatedBy: string | null
}

export type InquireListOutletV2Request = {
  brandIds: Array<number>
  groups: Array<string>
  pageIndex: number
  pageSize: number
}

export type OutletV2Props = {
  address: string
  billFooter: string
  billHeader: string
  city: string
  companyCode: string | null
  createdAt: string
  description: string
  district: string
  externalId: string
  isActive: boolean
  latitude: number
  link: string
  longitude: number
  merchantName: string | null
  outletCode: string
  outletEmail: string
  outletGroup: string
  outletId: number
  outletImage: string
  outletInitial: string
  outletName: string
  phone: string
  postalCode: string
  province: string
  subDistrict: string
  type: string
  updatedAt: string | null
  whatsappNumber: string
}
