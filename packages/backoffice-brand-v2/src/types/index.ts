export interface IPropsListBrand {
  group: string
  groups: any[]
  status: string
  search: string
  limit: number
  page: number
}

export type IListBrand = {
  brandId: number
  brandIdInternal?: string
  brandGroup: string
  brandName: string
  brandLogo?: string
  letterColor: string
  outlets?: []
  inactiveDatetime?: string | null
  isActive?: boolean
  createdAt?: string | null
  updatedAt?: string | null
}

export type IApiResponse = {
  data: Array<IListBrand>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export interface IPropsAddBrand {
  group: string
  brandName: string
  brandLogo: string
  letterColor: string
  isActive: boolean
}

export type IData = {
  brandId: number
  externalId: string
  brandGroup: string
  brandName: string
  brandLogo: string
  letterColor: string
  inactiveDatetime?: any
  isActive: boolean
  createdAt: string
  updatedAt?: any
  isDeleted: boolean
  deletedAt?: any
}

export type IProsUpdateBrand = {
  brandId: number
  group: string
  brandName?: string | undefined
  brandLogo?: string | undefined
  letterColor: string
  isActive?: boolean | undefined
}

export type IPropsDeleteBrand = {
  brandId: number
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
