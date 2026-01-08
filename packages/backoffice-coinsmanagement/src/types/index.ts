export type IListCoinsManagement = {
  id: string
  name: string
  type: string
  sourceAccumulation: string
  validFrom: string
  validTo: string
  expiredCoin: number
  brands: string
  status: string
  categoryGenerals?: string
  duplicate?: string
  products?: string
  customerGroups?: string | null
  tiers: any
  tierId: any
  tierName: any
}

export interface IPropsListCoinsMangement {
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
  categoryId: number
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
  mobilePhoneNumber: string | undefined | null
  date: string | undefined | null
  type: string | undefined | null
}

export type IApiResponse = {
  data: Array<IListCoinsManagement>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IFormInput = {
  name: string
  type: string | null | undefined
  sourceAccumulation: string | null | undefined
  referrer?: number | null
  referee?: number | null
  validFrom: string
  validTo: string
  typeTransaction?: string | null
  rewardType: string | null | undefined
  rewardValue: number | null | undefined
  maxCashback: number | null | undefined
  kuota: number | null | undefined
  minTransaction: number | null | undefined
  maxTransaction: number | null | undefined
  expiredCoin: number | null | undefined
  status: string | null | undefined
  brands: any
  outlets: any
  categoryOutlets: any
  parentCategoryMenu: any
  products: any
  categories: any
  customerTiers: any
  customerGroups: any
  excludeCustomerGroup: any
  tiers: any
}

export interface IPropsAddProgram {
  name: string
  type: string | null | undefined
  sourceAccumulation: string | null | undefined
  referrer?: number | null
  referee?: number | null
  validFrom: string
  validTo: string
  typeTransaction?: string | null
  rewardType: string | null | undefined
  rewardValue: number | null | undefined
  maxCashback: number | null | undefined
  kuota: number | null | undefined
  minTransaction: number | null | undefined
  maxTransaction: number | null | undefined
  expiredCoin: number | null | undefined
  status: string | null | undefined
  brands: any
  outlets: any
  categoryOutlets: any
  products: any
  categories: any
  customerTiers: any
  customerGroups: any
  parentCategoryMenu: any
  excludeCustomerGroup: any
  tiers: any
}

export type IPropsDetailCoin = {
  coinID: string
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
