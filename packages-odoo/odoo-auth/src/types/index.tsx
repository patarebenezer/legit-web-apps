export interface IStateAuth {
  searchColumn: any[]
  action: string
  isLogin: boolean
  data: Data
}

export interface Data {
  refresh_token: string
  access_token: string
  expires_at: number
  user_id: number
  username: string
  email: string
  acls: string[]
  site_code: string
}

export type queryParamsJournalHead = {
  page?: number
  pageSize?: number
  source?: string
  nameTrx?: string
  dateTrxFrom?: string
  dateTrxTo?: string
  number?: string
  vendor?: string
  sitesCode?: string
  journalName?: string
  isSend?: boolean
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsPOHead = {
  page?: number
  pageSize?: number
  source?: string
  numberPO?: string
  vendor?: string
  dateOrderFrom?: string
  dateOrderTo?: string
  sitesCode?: string
  paymentTerm?: string
  dateApprovedFrom?: string
  dateApprovedTo?: string
  isSend?: boolean
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsSOHead = {
  numberSO?: string
  createDateFrom?: string
  createDateTo?: string
  vendor?: string
  paymentTerm?: string
  dateOrderFrom?: string
  dateOrderTo?: string
  sitesCode?: string
  isSend?: boolean
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}
