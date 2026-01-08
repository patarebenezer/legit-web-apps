export type IListArActivity = {
  arActivityId: string
  name: string
  triggrerActivity: string
  status: string
  periodeEnd: string
  periodeStart: string
}

export type IListHistoryManualTrigger = {
  arActivityId: string
  memberName: string
  phoneNumber: string
  status: string
  rewardType: string
  rewardValue: string
  createdDate: string
}

export type IPropsArActivity = {
  name: string
  description: string
  eventId?: string | null
  icon: string | null
  details: string | null
  coinBurnValue: number | undefined | null
  tnc: string | null
  status: string
  triggrerActivity: string | undefined
  minValue: number | undefined | null
  marker: string | null | undefined
  periodeStart: string
  periodeEnd: string
  arCharacters: any
  customerGroups: any
  tiersId: any
  tiersName: any
  outlets: any
  brands: any
}

export interface IPropsListArActivity {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IApiResponse = {
  data: Array<IListArActivity>
  meta: {
    totalRowCount: number
  }
  total: number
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

export interface IListMember {
  id?: string
  memberCode?: string | null
  mobilePhoneNumber?: string | null
  totalPayment?: any
  fullName?: string | null
  tokenBalance?: any
}
