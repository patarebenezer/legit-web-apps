export type IListSalesRecap = {
  orderId: string
  status: string
  orderIdExternal?: string
  queueNumber: string
  orderNumber: string
  billNumber: string
  tableNumber: string
  createdDateTime: string
  readyToPickupDateTime?: string
  completedDateTime?: string
  receivedDateTime?: string
  cancelledDateTime?: string
  cancelReason?: string
  cancelReasonDetail?: string
  customerCode?: string
  customerName?: string
  mobileNumber?: string
  email?: string
  salesMode: string
  platform: string
  subTotal: number
  totalAmount: number
  token?: string
  brand: string
  outlet: string
  posUser?: string
  paymentMethod: string
  idrSubTotal: number
  idrTotalAmount: number
  salesDate: string
}

export interface IPropsListSalesRecap {
  search?: string | null
  startDate: string
  endDate: string
  pageSize: number
  pageIndex: number
  outletIds?: number[] | undefined
}

export type IListOrderDetail = {
  menuCategory: string
  menuCategoryDetails: string
  menu: string
  menuCode: string
  menuQty: number
  variants: string
  notes: string
}

export interface IPropsOrderDetail {
  orderId: string | null
  pageSize: number
  pageIndex: number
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

export type IListOutlet = {
  outletId?: number
  outletName: string
}

export interface IPropsExportFile {
  fileType?: string
  search?: string | undefined
  pageSize?: number | null | undefined
  pageIndex?: number | null | undefined
  startDate?: string | null | undefined
  endDate?: string | null | undefined
  outletIds?: number[] | undefined
}

export interface IPropsExportFileDetail {
  fileType?: string
  search?: string | undefined
  pageSize?: number | null | undefined
  pageIndex?: number | null | undefined
  startDate?: string | null | undefined
  endDate?: string | null | undefined
  outletIds?: number[] | undefined
}

export interface IPropsGetListOutlet {
  pageSize: number
  pageIndex: number
  search?: string | null
}
