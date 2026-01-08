export type IListVoucher = {
  id: string
  voucherId: string | null
  voucherName: string | null
  eVoucher: boolean
  qty: number | null | undefined
  rewardBaseOn: string | null
  ammount: number | null
  rewards: number | null
  duplicate?: string | null
  voucherType: string | null
  voucherQuota: number | null
  maxDiscount: number | null
  transactionType: string | null
  pinPosition: number | null
  minTransaction: number | null
  used: string | null
  expiredDays: number | null
  details: string | null
  termsAndConditions: string | null
  brands: any
  imageUrl: string | null
  outlets: string | null
  categoryOutlets: string | null
  products: string | null
  categoryGenerals: string | null
  customerGroups: string | null
  status: string
  tierName?: string
  isHidden: boolean
  valueHidden: string
  maxUsedValue: number | null
  maxQuotaUsedValue: number | null
}

export interface IPropsListVoucher {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListSummaryCoinDetail {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IPropsGetListCategory = {
  categoryId: number | null
  categoryGeneral: string
  status: string
  seacrh: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsGetListProduct = {
  name: string
  brandId: number | null
  brand: string
  outletId: number | null
  outlet: string
  categoryId: number | null
  category: string
  isActive: boolean | null
  search: string
  longitude: number | null
  latitude: number | null
}

export type IListHistory = {
  memberCode: string | undefined | null
  customerName: string | undefined | null
  email: string | undefined | null
  phoneNumber: string | undefined | null
  date: string | undefined | null
  type: string | undefined | null
}

export type IApiResponse = {
  data: Array<IListVoucher>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsVoucher {
  voucherId: string | undefined
  voucherName: string | undefined
  qty: number | null | undefined
  qtyRedeem: number | null | undefined
  rewardBaseOn: string | null | undefined
  amount: number | null
  voucherType: string | null | undefined
  voucherQuota: number | null | undefined
  maxDiscount: number | null | undefined
  isForSlashedPrice: boolean
  transactionType: string | null | undefined
  minTransaction: number | undefined | null
  used: string | null | undefined
  expiredDays: number | undefined | null
  details: string | null
  termsAndConditions: string | null
  validFrom: string | null | undefined
  validTo: string | null | undefined
  brands: any
  imageUrl?: string | undefined | null
  outlets: any
  categoryOutlets: any
  products: any
  categoryGenerals: any
  customerGroups: any
  pinPosition: number | null
  status: string
  howToUse: string | null | undefined
  eVoucher: boolean
  isRedeemItem: boolean
  autoApply: boolean
  categoryGroups: any
  tiers: any
  notifications: any
  isGetCoin?: boolean
  maxUsedValue: number | undefined
  maxQuotaUsedValue: number | undefined
  isImageInfo: boolean
  excludeCustomerGroups: any
  isHidden: boolean
  valueHidden: string
  isMission: boolean
}

export type IPropsDetailVoucher = {
  voucherID: string
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  voucherID?: string
  type?: string
}
