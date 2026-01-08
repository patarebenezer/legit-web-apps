export interface IPropsListCustomerGroup {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListGenerateCustomerGroup {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListCustomerGroup = {
  id: string | null
  groupName: string | null
  groupDescription: string | null
  status: string | null
}

export type IListCustomerList = {
  no: number
  userId: string | null
  action?: string | null
  name: string | null
  email: string | null
  phoneNumber: string | null
  gender: string | null
  memberCode?: string | null
}

export type IApiResponse = {
  data: Array<IListCustomerGroup>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddCustomerGroup {
  groupName: string | null
  groupDescription: string | null
  status: string | null
  sourceData: string | null
  isAuto: boolean | null
  mediaUrl: string | null
  mediaSource: string | null
  generateGroup: any
  idUrl: any
}

export interface IPropsGenerateCustomerList {
  ageFrom?: number | null
  ageTo?: number | null
  brandIds?: any
  categoryIds?: any
  categoryOutletIds?: any
  frequencyFrom?: number | null
  frequencyTo?: number | null
  gender?: string | null
  startDate?: string | null
  endDate?: string | null
  preferenceIds?: any
  spendingFrom?: number | null
  spendingTo?: number | null
  voucherId?: string | null
  voucherCode?: string | null
  statusVoucher?: string | null
}

export interface IPropsDetailGroup {
  groupID: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsGetListCategory = {
  categoryId: number
  categoryGeneral: string
  status: string
  search: string
}

export type IPropsGetListPreferences = {
  preferenceId: number
  category: string
  preferenceItem: string
  search: string
}

export type IData = {
  groupName: string | null
  groupDescription: string | null
  status: string | null
  sourceData: string | null
  generateGroup: any
  idUrl: any
  isAuto: boolean | null
  mediaUrl: string | null
  mediaSource: string | null
  id: string | null
  createdAt: string | null
  updatedAt: string | null
  disableAt: string | null
}

export type IApiGenerateResponse = {
  data: Array<IPropsGenerateCustomerList>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsUplpadCustomerList {
  idUrl: string | null
  limit: number | null
  pageIndex: number | null
  search: string | null
}

export type IApiUploadResponse = {
  data: Array<IPropsUplpadCustomerList>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsListCustomerList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListCustomersList = {
  id: string
  name: string | null
  mobilePhoneCode: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  createdAt: string | null
  isBlocked: any
  memberCode: string
  tier: string | null
  totalSpending: number | null
  coinBalance: number | null
  isMobilePhoneNumberVerified: boolean | null
  source: string | null
  group: string | null
}

export interface IPropsAddCustomer {
  tagId: string | null
  userIds: any
}

export interface IPropsExportFile {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  type?: string
}

export interface IPropsExportFileGenerated {
  ageFrom?: number | null
  ageTo?: number | null
  brandIds?: any
  categoryIds?: any
  categoryOutletIds?: any
  frequencyFrom?: number | null
  frequencyTo?: number | null
  gender?: string | null
  startDate?: string | null
  endDate?: string | null
  preferenceIds?: any
  spendingFrom?: number | null
  spendingTo?: number | null
}
