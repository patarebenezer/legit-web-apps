import { DataSourceType } from 'src/constant/presale'

export type IListToken = {
  id: string
  tokenId: string
  status: string
  eventName: string
  eventId: string
  currencyName: string
  tokenValue: number
  type: DataSourceType
  bundle: string
  name: string
  periodStartDatetime: string
  periodEndDatetime: string
  programId: string
}

export type IPropsToken = {
  eventId?: string | null
  eventName: string
  tokenValue: number | undefined
  currencyName: string
  type: string
  minValue?: number | undefined | null
  expiredDate: string | null
  bundles: { bundleName: string; value: number | null }[]
  description: string
  termsAndConditions: string
  status: string
}

export type IPropsPresale = {
  isMultiple?: boolean | null
  name: string | null
  iconUrl: string
  description: string
  pushNotif: string
  dataSourceType: DataSourceType | string
  minBuyToken?: number | null
  couponCode?: string | null
  couponQuota?: number | null
  periodStartDatetime: string | null
  periodEndDatetime: string | null
  announcementDatetime: string | null
  tokenId: string | null
  presaleProgramVouchers: [] | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  status: string
  isActive: string
  voucherCode: string
  voucherName: string
  qrQuota: number
  qrRewardAmount: number
}

export interface IPropsListToken {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  date?: string | null
  paymentName?: string | null
  status?: string | null
  programId?: string | null
  name?: string | null
  programPeriod?: string | null
}

export type IApiCustomerResponse = {
  data: Array<IListCustomerList>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IApiResponse = {
  data: Array<IListToken>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  dataSourceType?: 'SCAN_QR' | 'COUPON'
}

export interface IListHistory {
  transactionDate: string
  transactionId: string
  memberCode: string
  memberName: string
  transactionType: string
  tokenValue: number
  totalAmount: number
  paymentMethodName: string
  updatedBy: string
  status: string
}

export interface IListHistoryPresale {
  id: string
  transactionId?: string
  transactionCode?: string
  voucherCode?: string
  memberCode: string
  couponCode?: string
  memberName?: string
}

export interface IListReport {
  dmRefund: number
  dmTopUp: number
  paymentMethod: string
}

export type IApiHistoryResponse = {
  data: Array<IListHistory>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IPropsRefund = {
  memberCode: string
  tokenAmount: number | undefined
  totalRefund: any
  paymentMethod: string | null
}

export type IPropsTopUp = {
  userId: string
  tokenId: string
  tokenAmount: number | undefined
  paymentMethod: string | null
  paymentDate: string | null
}

export type IListMember = {
  id?: string
  memberCode?: string | null
  mobilePhoneNumber?: string | null
  totalPayment?: any
  fullName?: string | null
  tokenBalance?: any
}

export type IPropsRefundSubmit = {
  tokenId: string
  qrString: string
  tokenAmount: number
  paymentMethod: string
  paymentDate: string
}

export type IPropsPresaleVoucher = {
  group: string
  status: string
  search: string
}

export interface FileProp {
  name: string
  type: string
  size: number
}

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
}

export interface IPropsInputWinner {
  couponCode: string
  memberCode: string
}

export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IListCustomerCoupon {
  id: string
  memberName: string
  memberCode: string
  transactionCode: string
  couponCode: string
  voucherCode?: string
  checked?: boolean
}

export interface IApiCustomerCouponResponse {
  data: Array<IListCustomerCoupon>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsImportFileInject {
  presaleProgramId: string
  idUrl: string
}
