export type IListVoucherBundle = {
  id?: string
  bundleName: string
  dateFrom: string
  dateTo: string
  status: string
  voucherCodes: string
  claim: any
  excludeDays?: any
  validDays?: any
}

export interface IPropsListVoucherBundle {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IApiResponse = {
  data: Array<IListVoucherBundle>
  meta: {
    totalRowCount: number
  }
  total: number
}
export type IPropsVoucherBundle = {
  id?: string | null
  status?: string | null
  bundleName?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  excludeDaysOfWeeks?: any
  eligileInDays?: any
  dineInVouchers?: any
  deliveryVouchers?: any
  bundleId?: string | null
  voucherId?: string | null | undefined
  voucherCode?: string | null | undefined
  waitingPeriod?: string | null | undefined
  voucherName?: string | null
  waitingPeriodValue?: any
  transactionType?: string | null
  voucherBundleId?: string | null
  voucherType?: string | null
  quota?: number | null
  claim?: number | null
  position?: number | null | undefined
}

export type IPropsBundle = {
  id?: string | null
  voucherId?: string | null | undefined
  voucherCode?: string | null | undefined
  waitingPeriod?: string | null | undefined
  voucherName?: string | null | undefined
  waitingPeriodValue?: any | undefined
  bundleId?: string | null
  transactionType?: string | null | undefined
  voucherBundleId?: string | null | undefined
  voucherType?: string | null | undefined
  quota?: number | null | undefined
  claim?: number | null | undefined
  position?: number | null | undefined
}
export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
}
