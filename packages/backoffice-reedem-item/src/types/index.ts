export interface IPropsListNotification {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}
export interface IPropsListHistory {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  redeemId?: string
}

export type IPropsReedem = {
  reedemItemId?: string
  voucherId: string
  voucherCode?: string
  brands?: string
  productName?: string
  price?: number | undefined | any
  priceCoin?: number | null | undefined
  coinCost?: number | null | undefined
  qty?: number | null | undefined
  periodeFrom?: string
  periodeTo?: string
  validFrom?: string
  validTo?: string
  expiredDays?: number
  tiers?: any
  excludeCustomerGroups?: any
  customerGroups?: any
  status: string
}

export type IListReedemItem = {
  id?: string
  status: string
  brandName: string
  productName: string
  tierName: string
  productPrice: number | null
  price: number | null
  coinCost: number
  usageFrom: number
  voucherId: number
  usageTo: number
  startDate: string
  endDate: string
}

export type IApiResponse = {
  data: Array<IListReedemItem>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IApiResponseHistory = {
  data: Array<IListHistory>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsListCustomerGroup {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsAddNotification {
  contentName?: string | null | undefined
  type?: string | null | undefined | { label: string; value: string }
  schedule?: string | null | undefined
  customerGroup?: any
  senderEmail?: string | null | undefined
  headTitle?: string | null | undefined
  description?: string | null | undefined
  subject?: string | null | undefined
  image?: string | null | undefined
  launchUrl?: string | null | undefined
  additionalData?: AdditionalData[]
  status?: string | null | undefined
  buttonText?: string | null | undefined
}

export interface AdditionalData {
  keyword?: string
  label?: string
}

export interface IPropsDetailNotification {
  contentName?: string
  type?: string | null | undefined | { label: string; value: string }
  schedule?: Date
  customerGroup?: any
  senderEmail?: string
  headTitle?: string | null | undefined
  description?: string | null | undefined
  image?: string | null | undefined
  launchUrl?: string
  additionalData?: AdditionalData[]
  status?: string
  createdAt?: Date
  updatedAt?: Date
  disableAt?: null
  buttonText?: string | null | undefined
}
export interface CustomerGroup {
  customerGroupId?: string
  customerGroupName?: string
}

export interface IPropsDetailReedemItemID {
  reedemItemId: string | undefined
}

export interface IListHistory {
  redeemDate: string
  memberCode: string
  customerName: string
  voucherCode: string
  brand: string
  outlet: string
  transactionDate: string
  trxNo: string
  totalAmount: number
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  redeemId?: string
  type?: string
}
