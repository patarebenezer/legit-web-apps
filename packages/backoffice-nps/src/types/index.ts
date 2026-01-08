export type IListNPS = {
  surveyId: string
  surveyName: string
  surveyStatus: string
  outletName: string
  outlets: string
  status: string
  totalEntry: number | null
  completionRate: number | null
  surveyQuestionAmount: number | null
}

export type IListHistoryNPS = {
  guestCustomerName: string | null
  customerTierName: string | null
  customerPhoneNumber: string | null
  salesNumber: string | null
  createdAt: string | null
  completionRateRatio: string | null
  triggerStatus: string | null
  reward: string | null
  customerNpsScore: string | null
  customerSurveyCompletionStatus: string | null
}

export type IListHistoryGeneral = {
  memberName: string | null
  memberTier: string | null
  phoneNumber: string | null
  progressSurvey: string | null
  totalSurvey: string | null
  reward: string | null
  rewardName: string | null
  salesNum: string | null
  rewardValue: string | null
  status: string | null
  trigger: string | null
  userId: string | null
  date: string | null
}

export interface IPropsListNPS {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IApiResponse = {
  data: Array<IListNPS>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsNPS {
  surveyId?: string | null
  surveyName: string | null
  surveyBrandData: any
  startPeriod: string | null
  endPeriod: string | null
  brandNames?: any
  surveyOutletData: any
  outletNames?: any
  status: string
  memberTier: any
  memberTiers?: any
  customerGroupData: any
  customerGroupDatas?: any
  excludeCustomerGroupData: any
  surveyQuestionData: any
}

export interface IPropsUpdateNPS {
  surveyId?: string | null
  surveyName: string | null
  surveyBrandData: any
  startPeriod: string | null
  endPeriod: string | null
  brandNames?: any
  surveyOutletData: any
  outletNames?: any
  memberTier: any
  memberTiers?: any
  status: string
  customerGroupData: any
  customerGroupDatas?: any
  excludeCustomerGroupData: any
  surveyQuestionData: any
}

export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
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

export interface IPropsGeneral {
  generalSurveyId?: string | null
  name: string | null
  startPeriod: string | null
  endPeriod: string | null
  trigger: string | null
  triggerValue: number | null | string | undefined
  reward: string | null
  rewardId: string | null
  rewardName: string | null
  rewardValue?: number | null | string | undefined
  isPushNotif: boolean
  notifId: string | null
  notifName: string | null
  isPopUp: boolean
  popUpId: string | null
  popUpName: string | null
  status: string | null
  brands: any
  outlets: any
  tiers: any
  groups: any
  excludeGroups: any
  questions: any
}

export type IListGeneral = {
  id: string
  name: string
  duplicate?: string | null
  outlets: string
  status: string
  totalEntry: number | null
  completionRate: number | null
}
