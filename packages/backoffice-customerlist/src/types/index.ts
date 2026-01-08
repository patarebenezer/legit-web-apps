export interface IPropsListCustomerList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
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
  totalSpendingLifetime: number | null
  totalFrequencyTransactionLifetime: number | null
  coinBalance: number | null
  isMobilePhoneNumberVerified: boolean | null
  source: string | null
  group: string | null
  isSuspend: any
}

export type IListFavorite = {
  productId: string | null
  productName: string | null
  brandName: string | null
  outletName: string | null
}

export type IApiResponse = {
  data: Array<IListCustomerList>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddCustomerList {
  name: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  isBlocked?: boolean | null
  tierId: string | null
  isSuspend?: boolean | null
  reason?: string | null
}

export type IPropsUpdateCustomerList = {
  name: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  isBlocked?: boolean | null
  isSuspend?: boolean | null
  reason?: string | null
  tierId: string | null
}

export type IData = {
  name: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  canUpdateName: boolean | null
  tier: string | null
  isBlocked?: boolean
  blockedReason?: string | null
  memberCode: string | null
  createdAt: string | null
  isSuspend?: boolean
  suspendReason: string | null
}
export interface IPropsListTier {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}
export interface IPropsListTransaction {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListFavorite {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListmenuRecommendation {
  timeCategory: string
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListTransaction = {
  menuName: string | null
  quantity: number | null
  total: number | null
  brand: string | null
  outlet: string | null
  paymentType: number | null
  status: string | null
  orderId: string | null
  orderDate: string | null
  transactionType: string
  menuId: string | null
}

export type IListPreferences = {
  category: string | null
  preferenceItem: string | null
}

export type IListAddress = {
  id: string | null
  longitude: any | null
  latitude: any | null
  addressName: string | null
  streetName: string | null
  city: string | null
  district: string | null
  village: string | null
  postalCode: string | null
  country: string | null
  detailAddress: string | null
  fullAddress: string | null
  isDefault: boolean | null
  createdAt: string | null
}

export type IApiTransactionResponse = {
  data: Array<IListTransaction>
  meta: {
    total: number
  }
  total: number
}

export interface IPropsListCoins {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListPreferences {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListAddress {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListTokenHistory {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  eventId: string
}

export type IListCoins = {
  orderId: string
  orderDate: string
  type: string
  transactionId: string | null
  totalCoin: number | null
  coinName?: string | null
}

export type IListTokenHistory = {
  orderId: string
  orderDate: string
  eventName: string
  transactionType: string
  tokenValue: number
  expiredDate: string
}

export type IListSpendingAndFrequency = {
  totalSpendingLifetime: number | null
  totalFrequencyTransactionLifetime: number | null
}

export type IListMenuRecomendation = {
  productId: string
  productName: string
  outletId: number
  outletName: string
  outletCode: string
  brandId: number
  brandName: string
  mealTime: string
  price: number | null
  mealCategory: string
  customerGroup: string
}

export type IApiCoinsResponse = {
  data: Array<IListCoins>
  meta: {
    total: number
  }
  total: number
}
export interface IPropsExportFile {
  exportType?: string
  type?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  id?: string
  eventId?: string
}
