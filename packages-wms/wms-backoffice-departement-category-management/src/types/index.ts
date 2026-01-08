export interface IPropsDepartement {
  id?: string | null
  name?: string | null
  code?: string | null
  description?: string | null
  isActive?: boolean
  status?: boolean
  updatedAt?: string | null
  pageSize: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export interface IPropsAddEditDepartement {
  name: string
  code: string
  description: string
  status: boolean
}

export interface IApiDetailDepartementResponse {
  name: string
  code: string
  description: string
  isActive: boolean
}

export interface IApiResponse {
  totalData: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListDepartement>
}

export interface IListDepartement {
  id: string
  name: string
  code: string
  description: string
  isActive: boolean
  updatedAt: string
}
