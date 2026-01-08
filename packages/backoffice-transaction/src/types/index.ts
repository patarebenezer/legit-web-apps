export type IApiResponse = {
  data: Array<IListTransaction>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IListTransaction = {
  no: number | null
  cartId: string | null
  status: string | null
  salesNo: string | null
  billNum: string | null
  brandId: number | null
  brandName: string | null
  outletId: number | null
  outletName: string | null
  orderDate: string | null | undefined
  userId: string | null
  memberCode: string | null
  name: string | null
  gender: string | null
  phoneNumber: string | null
  email: string | null
  address: string | null
  transactionType: string | null
  menuId: string | null
  menuName: string | null
  qty: number | null
  discount: string | null
  appVersion: string | null
  deliveryFee: number | null
  totalAmount: any
  coinUse: any
  earningCoin: any
  paymentType: string | null
  tierName: string | null
  platform: string | null
  subTotal: any
  rateValue: number | null
  isSatisfied: boolean | null
  comment: string | null
  calculate: boolean | null
  isOtherCost: boolean | null
  voucherCode: string | null
  voucherType: string | null
  voucherProgress: string | null
  partnership: string | null
  confirmedByName: string | null
  deliveryTrackingStatusNow: string | null
  isCoinRecalculated: boolean | null
}

export interface IPropsListTransaction {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  isFetchData?: boolean
  isFetchCount?: boolean
  cartId?: string | null
  search?: string | null
  sortBy?: string | null
  startEnd?: string | null
  startPeriod?: string | null
}

export interface IPropsCalculateCoins {
  cartId: string | null
}

export interface IPropsListDelivery {
  cartId: any
}

export interface IListTrackingOrder {
  createdDate: string | null
  statusName: string | null
  lastActive: boolean | null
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
  startEnd?: string | null | undefined
  startPeriod?: string | null | undefined
}
