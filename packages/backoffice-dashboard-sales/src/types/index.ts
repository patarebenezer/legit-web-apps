export type IListBrandGroup = {
  groupBrand: string
}

export type IListBrand = {
  brandId?: number
  brandName: string
}

export type IListSalesMode = {
  salesModeId?: string
  salesModeName: string
}

export type IListOutlet = {
  outletId?: number
  outletName: string
}

export type IListPaymentMethod = {
  paymentMethodCode?: string
  paymentMethodName: string
}

export type IListPlatform = {
  platform: string
}

export type IListTopMenu = {
  menuItemId?: string
  menuItemName?: string
}

export type IListWorstMenu = {
  menuItemId?: string
  menuItemName?: string
}

export type IListSalesMenu = {
  menuItemId?: string
  menuItemName?: string
}

export type IListTransaction = {
  totalPrice: number | null
  transactionTotal: number | null
  totalToken: number | null
  totalCost: number
}

export type IListVoidTransaction = {
  totalPrice: number | null
  transactionTotal: number | null
  totalToken: number | null
  totalCost: number
}

export type IListVoucherTransaction = {
  totalPrice: number | null
  transactionTotal: number | null
  totalToken: number | null
  totalCost: number
}

export type IListMenuCategory = {
  menuCategoryId?: string | undefined
  menuCategoryName?: string | undefined
  menuCategoryCode?: string | undefined
}

export type IPropsGetDataBrand = {
  group: string
  groups?: string[] | undefined
  status: string
  search?: string | null
  limit: number
  page: number
}

export type IPropsGetListSalesMode = {
  search?: string | null
  pageSize: number
  pageIndex: number
  isActive?: boolean | undefined
}

export type IPropsGetPaymentMethod = {
  pageSize: number
  pageIndex: number
  search?: string | null
  isActive?: boolean
  salesModeIds?: any[] | undefined
  outletIds?: any[] | undefined
}

export interface IPropsGetListOutlet {
  pageSize: number
  pageIndex: number
  search?: string | null
  groups?: string[] | undefined
  brandIds?: any[] | undefined
}

export type IPropsTransactionReport = {
  outletIds?: any[] | undefined
  brandIds?: any[] | undefined
  paymentMethodCodes?: any[] | undefined
  salesModeIds?: any[] | undefined
  groups?: string[] | undefined
  platforms?: string[] | undefined
  startDate?: string | undefined
  endDate?: string | undefined
}

export type IPropsTopWorstSalesMenu = {
  salesModeIds?: any[] | undefined
  brandIds?: any[] | undefined
  outletIds?: any[] | undefined
  groups?: string[] | undefined
  channels?: string[] | undefined
  paymentMethodCodes?: any[] | undefined
  menuCategoryIds?: any[] | undefined
  startDate?: string | undefined
  endDate?: string | undefined
}

export type IPropsGetTotalCancelOrder = {
  groups?: string[] | undefined
  salesModeIds?: any[] | undefined
  brandIds?: any[] | undefined
  outletIds?: any[] | undefined
  channels?: string[] | undefined
  paymentMethodCodes?: any[] | undefined
  startDate?: string | undefined
  endDate?: string | undefined
}

export type IPropsCategoryOutletByOutletId = {
  outletIds?: any[] | undefined
  salesModeIds?: string[] | undefined
  brandIds?: any[] | undefined
  pageSize: number
  pageIndex: number
  search?: string | null
}
