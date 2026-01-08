export interface IPropsListCategory {
  categoryId: number
  categoryGeneral: string
  status: string
  search: string
  limit: number
  page: number
}

export type IListCategory = {
  categoryId: number
  categoryGeneral: string
  isActive: boolean
  createdAt: Date
  updatedAt?: any
  isDeleted: boolean
  deletedAt?: any
  grupCategory: string | null
}

export type IApiResponse = {
  data: Array<IListCategory>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export interface IPropsAddCategory {
  categoryGeneral: string
  isActive: boolean
  groupCategory: string | null
}

export type IData = {
  categoryId: number
  categoryGeneral: string
  isActive: boolean
  createdAt: Date
  updatedAt?: any
  isDeleted: boolean
  deletedAt?: any
  groupCategory: string | null
  grupCategory: string | null
}

export type IPropsUpdateCategory = {
  categoryId: number
  categoryGeneral: string
  isActive?: boolean
  groupCategory: string | null
}

export type IPropsDeleteCategory = {
  categoryId: number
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
