export type IPaginationState = {
  pageIndex: number
  pageSize: number
}

export type IPaymentMethod = {
  paymentMethodId: number
  isActive: boolean
  paymentMethodName: string
  paymentMethodCode: string
  paymentMethodTypeName: string
  merchantDiscountRate: number
  totalOutlet: number
}

export type IParamsAddPaymentMethod = {
  paymentMethodName: string
  paymentMethodType: number
  account: number
  paymentMethodCode: string
  allSalesMode: boolean
  salesModeIds: string[]
  outletIds: number[]
  isAuthorization: boolean
  isOpenCashDrawer: boolean
  themePayment: IDetailTheme
  merchantDiscountRate: number
  printedCount: number
  logoUrl: string | null
  isNeedScanQr: boolean | null | undefined
  sequence: number
  paymentMethodExternalCode?: string
}

export type IParamsGet = {
  pageSize: number
  pageIndex: number
  search: string
  isActive?: boolean
}

export type IParamsGetOutletBySalesMode = {
  salesModeIds: string[]
}

export type IDetailTheme = {
  id: number
  themeColor: string
  themeColorName: string
  fontColor: string
}

export type IFormPaymentMethod = {
  paymentMethodName: string
  paymentMethodType: any
  account: any
  paymentMethodCode: string
  allSalesMode: boolean
  salesModeIds: any[]
  outletIds: any[]
  isAuthorization: boolean
  isOpenCashDrawer: boolean
  themePayment: IDetailTheme
  merchantDiscountRate: number
  printedCount: number
  isActive: boolean
  logoUrl: string | null
  isNeedScanQr: boolean | null | undefined
  sequence: number
  paymentMethodExternalCode?: string
}

export type IDetailListOutlet = {
  outletId: number
  outletName: string
}

export type IDataListOutlet = {
  data: IDetailListOutlet[]
  totalData: number
  pageSize: number
  pageIndex: number
}

export type IPropsPaymentMethodExternalCode = {
  id?: number
  value: string
}
