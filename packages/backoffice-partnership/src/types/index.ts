export type IListPartnership = {
  id?: string
  status: string
  partnerName: string
  createdAt: string
  numOfMember: number
}

export type IListMember = {
  id?: string
  memberCode: string | null
  fullName: string | null
  phoneNumber: string
  countryCode?: string | null
  delete?: string | null
  email: string | null
}

export type IApiResponse = {
  data: Array<IListPartnership>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IPropsPartnership = {
  partnerName: string
  idUrl: string
  descText: string
  imageUrl: string
  contentId: string
  status: string
  userId?: string | null
  apiKey?: string | null
  key?: string | null
  token?: string | null
}

export interface IPropsGetMember {
  urlId?: string | null
  limit?: number
  pageIndex?: number
  search?: string | null
  orderBy?: string
  sortBy?: string
}

export type IPropsGift = {
  id?: string
  giftName: string
  totalGift: number | null
  imageUrl: string | null
}
export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  userId?: string | null
  apiKey?: string | null
  key?: string | null
  token?: string | null
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsCustList = {
  customerType: string | null
  source: string | null
  customerCode: string | null
  customerName: string | null
  noHp: string | null
  trxno: string | null
  totalReferral: number
  outletName: string | null
  totalAmount: number | null
  CouponCode: string | null
}

export type IPropsListWinner = {
  gift: string | null
  customerCode: string | null
  customerName: string | null
  winnerPhoto: string | null
  verification: string | null
}

export type IPropsDetailGift = {
  giftId: string | undefined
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
