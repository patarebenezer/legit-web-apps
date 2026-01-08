export type IListCustomerList = {
  id: string | null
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
  isSuspend: any
  checked?: boolean
}

export type IListInjectVoucher = {
  memberCode: string
  posVoucherHistoryId: string
  userId: string
  userName: string
}

export type IListPOSVoucher = {
  id?: string
  voucherName: string
  posVoucherId?: string
  voucherId: string
  status: string
  eventName: string
  qty: any
  outlet?: any
  outlets: any
  startDate: string
  endDate: string
}

export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListMember = {
  id?: string
  memberCode: string | null
  fullName: string | null
  phoneNumber: string
  countryCode?: string | null
  email: string | null
}

export type IApiCustomerResponse = {
  data: Array<IListCustomerList>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IApiResponse = {
  data: Array<IListPOSVoucher>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IPropsPOSVoucher = {
  voucherName: string
  posVoucherId?: string
  isChooseToken: boolean
  eventName: string | null
  eventId: string | null
  isMultiple: boolean
  isRewardAr: boolean
  isPresaleReward: boolean
  minTransaction: number | undefined | null
  voucherId: string
  qty: any
  outlet?: any
  outlets: any
  status: any
  startDate: string
  endDate: string
  description: string | null
}

export type IListHistory = {
  outletName: string
  redemeedAt?: string
  voucherCode: string
  orderId: string
  memberCode: string
  memberName: string
  menuName: any
  status: any
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  id?: string
  type?: string
}

export interface IPropsManualInject {
  posVoucherId: string
  userIds: string[]
  eventId: string
}

export interface FileProp {
  name: string
  type: string
  size: number
}

export interface IPropsImportFileInject {
  posVoucherId: 'string'
  eventId: 'string'
  idUrl: 'string'
}
