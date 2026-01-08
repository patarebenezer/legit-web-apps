export type IListRaffles = {
  id?: string | null
  status: string | null
  programName: string | null
  typeTransaction: string | null
  minTransaction: number | null | undefined
  periodeFrom: string | null
  periodeTo: string | null
  totalCustomer: number | null | undefined
  totalJoin: number | null | undefined
  winner: number | null | undefined
  totalGift: number | null | undefined
  raffleDate: string | null
}

export type IPropsDorprize = {
  programName: string
  brands: any
  isNewCustomer: boolean | null
  typeTransaction: string | null | undefined
  minTransaction: any
  isOldCustomer: boolean | null
  typeRefferal: string | null | undefined
  typeRefferalValue: any
  periodeFrom: string | null | undefined
  periodeTo: string | null | undefined
  imageUrl: string | null | undefined
  description: string | null | undefined
  termsAndConditions: string | null | undefined
  status: string | null | undefined
  giftIds: any
}

export type IPropsGift = {
  id?: string
  giftName: string
  totalGift: number | null
  imageUrl: string | null
}

export type IApiResponse = {
  data: Array<IListRaffles>
  meta: {
    totalRowCount: number
  }
  total: number
}
export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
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
