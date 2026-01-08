// FORM
export type FormAddPosNotification = {
  name: string
  title: string
  outletIds: Array<number>
  description: string
  startDate: string
  endDate: string
  imageUrl: string
  isActive: boolean
  saveAsDraft: boolean
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: string
  outlet: ListOutlet[] | []
}

export type FormDetailPosNotification = {
  id: string
  name: string
  title: string
  outletIds: Array<number>
  description: string
  startDate: string
  endDate: string
  imageUrl: string
  isActive: boolean
  saveAsDraft: boolean
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: string
  outlet: ListOutlet[] | []
}

export type PayloadCreatePosNotification = {
  name: string
  title: string
  outletIds: Array<number>
  description: string
  startDate: string
  endDate: string
  imageUrl: string
  isActive: boolean
  saveAsDraft: boolean
}

export type PayloadUpdatePosNotification = {
  name: string
  title: string
  outletIds: Array<number>
  description: string
  startDate: string
  endDate: string
  imageUrl: string
  isActive: boolean
  saveAsDraft: boolean
}

// DATATABLE
export type PayloadListPosNotification = {
  data: RowListPosNotification[]
  totalData: number
  totalPages: number
  pages: number
}

export type RowListPosNotification = {
  id: string
  name: string
  startDate: string
  endDate: string
  status: string
  outletCount: number
}

export type IPagination = {
  pageIndex: number
  pageSize: number
}

// OUTLETCOUNT
export type ApiResponseOutletCount = {
  data: Array<RowListOutletCount>
  totalData: number
  pageSize: number
  pageIndex: number
}

export type RowListOutletCount = {
  id: number
  name: string
  totalData: number
  pageSize: number
  pageIndex: number
}

export type ListOutlet = {
  outletId: number
  outletName: string
}
