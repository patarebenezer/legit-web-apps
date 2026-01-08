export interface IPropsListSalesMode {
  search: string
  pageSize: number
  pageIndex: number
}

export type IListSaleMode = {
  salesModeId: string
  salesModeName: string
  createdBy?: null | string
  createdAt?: null | string
  updatedBy?: null | string
  updatedAt?: null | string
  isActive?: null | boolean
}

export type IApiResponse = {
  data: Array<IListSaleMode>
  meta: {
    totalRowCount: number
  }
  totalData: number
  pagesIndex: number
  pageSize: number
}

export interface IPropsAddSalesMode {
  salesModeName: string
}

export type IData = {
  salesModeId: string
  salesModeName: string
  createdBy?: null | string
  createdAt?: null | string
  updatedBy?: null | string
  updatedAt?: null | string
  isActive?: null | boolean
}

export type IPropsUpdateSalesMode = {
  salesModeId: string
  salesModeName: string
  createdBy?: null | string
  createdAt?: null | string
  updatedBy?: null | string
  updatedAt?: null | string
  isActive: boolean
}

export type IPropsDeleteSalesMode = {
  salesModeId?: string
}
