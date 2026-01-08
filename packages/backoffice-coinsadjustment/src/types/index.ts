export type IListCoinsAdjustment = {
  date: string
  status: string
  memberCode: string
  customerName: string
  tierMembership: string
  coinsAdjustment: string
  reason: string
  linkDocument: string
  adjustedBy: string
  id?: string
  type?: string
  name?: string
}

export interface IPropsListCustomerList {
  value?: string | null
}

export interface IPropsListCoinsAdjustment {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IApiResponse = {
  data: Array<IListCoinsAdjustment>
  meta: {
    totalRowCount: number
  }
  total: number
}
export type IPropsCoinsAdjustment = {
  id?: string
  memberCode: string
  name: any
  coinAdjustmentType: string
  coinsAdjustment: any
  coinId?: string | null
  reason: string
  linkDocument: string
  status?: string
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  type?: string
}
