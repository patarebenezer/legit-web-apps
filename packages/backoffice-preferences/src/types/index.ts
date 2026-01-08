export interface IPropsListPreferences {
  preferenceId: number | null
  category: string
  preferenceItem: string
  search: string
  limit: number
  page: number
}

export type IListPreferences = {
  preferenceId: number
  category: string
  preferenceItem: string
  createdAt: Date
  updatedAt: Date
  isDeleted: boolean
  deletedAt: any
}

export type IApiResponse = {
  data: Array<IListPreferences>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export interface IPropsAddPreferences {
  category: string
  preferenceItem: string
}

export type IData = {
  preferenceId: number
  category: string
  preferenceItem: string
  createdAt: Date
  updatedAt: Date
  isDeleted: boolean
  deletedAt: any
}

export type IPropsUpdatePreferences = {
  preferenceId: number
  category: string
  preferenceItem: string
}

export type IPropsDeletePreferences = {
  preferenceId: number
}

export type IPropsExportFile = {
  type: string
  limit: number
  search?: string
  pageIndex: number
  orderBy: string
  sortBy: string
}
