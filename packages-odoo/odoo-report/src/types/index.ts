export type IListParamsTrialBalance = {}

export type baseResponseType = {
  code: number
  message: string
  success: boolean
  totalFilter: number
}

export type baseResponseDataType = {
  id: number
  created_by: number
  created_at: number
  updated_by: string
  updated_at: string
}

//type for base params
export type baseParamsType = {
  page?: number
  pageSize?: number
}

export type IListBodyTrialBalance = {
  companyId: number[]
  region: number[]
  brand: number[]
  outlet: number[]
  journalGroupId: number[]
  journalId: number[]
  datePrevFrom: string | Date
  datePrevTo: string | Date
  dateFrom: string | Date
  dateTo: string | Date
}

export type IListResponseDDLJournalGroup = {
  id: number
  name: string
  excluded_journal_ids: number[]
  company_code: string
}

export type IListBodyGeneralLedger = {
  dateFrom: string | Date
  dateTo: string | Date
  companyId: number[]
  region: number[]
  brand: number[]
  outlet: number[]
  journalId: number[]
  journalGroupId: number[]
}

export type IListResponseGeneralLedger = {
  account_type: string
  account_name: string
  date: string
  region_name: string
  brand_name: string
  outlet_name: string
  debit: number
  credit: number
  balance: number
}

export type IListBodyProfitAndLoss = {
  datePrevFrom: string | Date
  datePrevTo: string | Date
  dateFrom: string | Date
  dateTo: string | Date
  companyId: number[]
  region: number[]
  brand: number[]
  outlet: number[]
  journalGroupId: number[]
}

export type IListResponseProfitAndLoss = {
  account_type: string
  account_name: string
  prevPeriod: number
  period: number
  sales: number
  prevYTD: number
  YTD: number
  salesYTD: number
}

export type IListBodyBalanceSheet = {
  dateFrom: string | Date
  dateTo: string | Date
  companyId: number[]
  region: number[]
  brand: number[]
  outlet: number[]
  journalGroupId: number[]
}

export type data = {
  account_internal_group: string
  account_type: string
  account_name: string
  debit: number
  credit: number
  balance: number
}

export type dataTotal = {
  totalAssetCredit: number
  totalAssetDebit: number
  totalAssetBalance: number
  totalLiabilityCredit: number
  totalLiabilityDebit: number
  totalLiabilityBalance: number
  totalEquityCredit: number
  totalEquityDebit: number
  totalEquityBalance: number
}

export type IListResponseBalanceSheet = {
  data: data[]
  dataTotal: dataTotal[]
}

export type IListBodyReportJournal = {
  companyId: number[]
  region: number[]
  brand: number[]
  outlet: number[]
  journalGroupId: number[]
  journalId: number[]
  dateFrom: string | Date
  dateTo: string | Date
}

export type IListBodyExportWithoutPrevDate = IListBodyReportJournal & {
  companyName?: string
  period: string
  year: number
  regionCode?: string[]
  brandCode?: string[]
  outletCode?: string[]
  journalGroupName?: string[]
  journalName?: string[]
}

export type IListBodyExportWithPrevDate = IListBodyExportWithoutPrevDate & {
  datePrevFrom: string | Date
  datePrevTo: string | Date
}

export type IListResponseReportJournal = {
  journal_name: string
  move_name: string
  account_name: string
  debit: number
  credit: number
  balance: number
}

export type dataResponseAnalyticAccount = IListColumnAnalyticAccount &
  baseResponseDataType & {
    company_id: number
    plan_id: number
    company_code: string
  }

export type IListColumnAnalyticAccount = {
  id_odoo_analytic_account: number
  code: string
  name: string
  company_name: string
  plan_name: string
}

export type queryParamsAnalyticAccount = baseParamsType & {
  idOdooAnalyticAccount?: number
  code?: string
  name?: string
  sitesCode?: string
  planName?: string
}

export type IListResponseAnalyticAccount = baseResponseType & {
  data: dataResponseAnalyticAccount[]
}

export type IListResponseCompany = baseResponseType & {
  data: dataResponseCompany[]
}

export type queryParamsCompany = {
  idOdooCompany?: number
  code?: string
  name?: string
}

export type IListColumnCompany = {
  id_odoo_company: number
  code: string
  name: string
}

export type IListParamsCompany = baseParamsType & queryParamsCompany

export type dataResponseCompany = IListColumnCompany & baseResponseDataType

export type IListColumnJournal = {
  id_odoo_account_journal: number
  code: string
  name: string
  type: string
  company_name: string
}

export type dataResponseJournal = IListColumnJournal &
  baseResponseDataType & {
    company_id: number
    company_code: string
  }

export type IListResponseJournal = baseResponseType & {
  data: dataResponseJournal[]
}

export type queryParamsJournal = baseParamsType & {
  idOdooAccountJournal?: number
  name?: string
  code?: string
  type?: string
  sitesCode?: string
}
