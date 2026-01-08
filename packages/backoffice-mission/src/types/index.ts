export type IListMission = {
  id: string
  missionName: string
  missionType: string
  activation: string
  validFrom: string
  duplicate?: string | null
  validTo: string
  expiredMission: number
  missionStructure: string
  status: string
  customerGroups: string
  customerTiers: string
  excludeCustomerGroups?: string | null
  tierName?: string | undefined
}

export interface IPropsListMisson {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListSummaryCoinDetail {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IPropsGetListCategory = {
  categoryId: number
  categoryGeneral: string
  status: string
  seacrh: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsGetListProduct = {
  name: string
  brandId: number | null
  brand: string
  outletId: number | null
  outlet: string
  categoryId: number | null
  category: string
  isActive: boolean | null
  search: string
  longitude: number | null
  latitude: number | null
}

export type IListHistory = {
  userId: string
  memberCode: string | undefined | null
  customerName: string | undefined | null
  gender?: string
  email: string | undefined | null
  phoneNumber: string | undefined | null
  date: string | undefined | null
  missionStatus: string | undefined | null
  currentTask?: string
  totalTask?: string
  transactionId: string
}

export type IApiResponse = {
  data: Array<IListMission>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsMission {
  missionName: string
  missionType: string | null | undefined
  missionStructure: string | null | undefined
  validFrom: string | null
  validTo: string | null
  expiredDays: number | null | string | undefined
  transactionType?: string | null | undefined
  imageUrl: string | null
  description?: string | null
  howToPlay: string | null
  termsAndConditions: string | null
  status: string
  customerGroups: any
  customerTiers: any
  excludeCustomerGroups: any
  excludeVouchers: any
  rewardType?: string | null | undefined
  bufferTime: number | undefined
  rewardTypeValue: any
  taskIds: any
  tasks?: any
  notifications?: any
}

export type IPropsDetailMission = {
  missionID: string
}

export type IPropsDetailTasks = {
  tasksId: string | undefined
}

export type IPropsTask = {
  id?: string
  taskName: string
  duplicate?: string
  taskType: string | null | undefined
  taskTypeValue: any
  minSpending: number | undefined | null
  rewardType: string | null | undefined
  rewardTypeValue: any
  description: string
  daysOfTheWeek?: boolean
  linkUrl?: string | null
  selectDay: string | null | undefined
  time?: boolean
  timeFrom: string | null
  timeUntil: string | null
  imageUrl: string
  brands: any
  outlets: any
  categoryOutlets: any
  categoryGroups: any
  categoryGenerals: any
  products: any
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
