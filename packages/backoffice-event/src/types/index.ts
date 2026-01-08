export type IPropsAddEvent = {
  eventId?: string
  eventName: string
  tokenId: string
  tokenName?: string
  tokenCode?: string
  tokenConversionRate?: number
  listArea: IPropsListArea[]
  listQueueDisplay: IPropsListQds[]
}

export type IPropsListArea = {
  id?: string
  areaName: string
  areaTitle: string
  areaCode: string
  sequence: number
  outletIds: number[]
  isShownInFooma: boolean
  imgUrl: string
  isActive?: boolean
  isDelete?: boolean
  isUpdate?: boolean
  isUpdateOutlet?: boolean
  action?: string
  outletId?: number
}

export type IPropsListQds = {
  id?: string
  queueDisplayCode: string
  queueDisplayName: string
  sequence: number
  listOutlet: IPropsListOutlet[]
  isActive?: boolean
  isDelete?: boolean
  isUpdate?: boolean
  isUpdateOutlet?: boolean
  action?: string
  outletId?: number
}

export type IPropsListOutlet = {
  outletId: number
  sequence: number
}

export type IPropsGetListOutlet = {
  pageSize: number
  pageIndex: number
  search?: string | null
}

export type IListOutlet = {
  outletId: number
  outletName: string
}

export type IPropsListToken = {
  search?: string | null
}

export type IListToken = {
  id: string
  name: string
  code: string
  convertionRate: number
}

export type IPropsGetEvent = {
  status: string
  search?: string | null
  pageSize: number
  pageIndex: number
}

export type IListEvent = {
  id: string
  eventName: string
  tokenId: string
  tokenName: string
  isActive: boolean
}

export type IPropsDeleteEvent = {
  id: string
}

export type IPropsDetailEvent = {
  id: string
}

export type IPropsEditEvent = {
  id?: string
  eventId?: string
  eventName: string
  tokenId: string
  tokenName: string
  tokenCode?: string
  tokenConversionRate?: number
  isActive?: boolean
  isDelete?: boolean
  isUpdate?: boolean
  listArea: IPropsListArea[]
  listQueueDisplay: IPropsListQds[]
}

export type IPropsUpdateEvent = {
  id: string
}

export type IListTokenFooma = {
  eventName: string
  tokenId: string
  tokenName: string
}

export type IPropsTokenFooma = {
  status?: string
}

export type IPropsCheckEventQueueDisplay = {
  eventId?: string
  listQueueDisplayCode: string[]
}

export type IPropsGetListBufferTimeRequest = {
  eventId: string
  pageSize: number | null
  pageIndex: number | null
}

export type IPropsGetListBufferTimeResponse = {
  listOutlet: IPropsGetListBufferTimeData[]
  pageSize: number | null
  totalData: number
  pageIndex: number | null
}

export type IPropsGetListBufferTimeData = {
  brandName: string
  outletName: string
  outletCode: string
  outletId: string
  eventId: string
  bufferAverageProcessingTimeInMinutes: number
}

export type IPropsUpdateListBufferTimeRequest = {
  listUpdateEventOutlet: { outletId: number; bufferAverageProcessingTimeInMinutes: number }[]
  isUpdate: boolean
}

export type IPropsGetListMenuProcessingTimeRequest = {
  eventId: string
  pageSize: number | null
  pageIndex: number | null
}

export type IPropsGetListMenuProcessingTimeResponse = {
  listMenu: IPropsGetListMenuprocessingTimeData[]
  pageSize: number | null
  totalData: number
  pageIndex: number | null
  averageProcessingTimeCategoryEnum: string[]
}

export type IPropsGetListMenuprocessingTimeData = {
  brandName: string
  productName: string
  averageProcessingTimeInMinutes: number
  averageProcessingTimeCategory: string
  eventId: string
  menuId: string
  menuCategoryName: string
}

export type IPropsUpdateListMenuProcessingTimeRequest = {
  listUpdateEventMenu: {
    menuId: string
    averageProcessingTimeInMinutes: number
    averageProcessingTimeCategory: string
  }[]
  isUpdate: boolean
}

export type IPropsModalWithIndex = {
  isOpen: boolean
  index: number
}
