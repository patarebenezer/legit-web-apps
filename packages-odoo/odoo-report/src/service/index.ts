import * as utils from '@odoo/utils'
import {
  IListBodyBalanceSheet,
  IListBodyExportWithoutPrevDate,
  IListBodyExportWithPrevDate,
  IListBodyGeneralLedger,
  IListBodyProfitAndLoss,
  IListBodyReportJournal,
  IListBodyTrialBalance,
  queryParamsAnalyticAccount,
  queryParamsCompany,
  queryParamsJournal
} from 'src/types'

export const reportTrialBalance = async (payload: IListBodyTrialBalance) => {
  return await utils.HttpClient.post(`/api/v1/report_trial_balance`, payload)
}

export const reportExportTrialBalance = async (payload: IListBodyExportWithPrevDate) => {
  return await utils.HttpClient.post(`/api/v1/report_trial_balance_download`, payload, { responseType: 'blob' })
}

export const reportGeneralLedger = async (payload: IListBodyGeneralLedger) => {
  return await utils.HttpClient.post(`/api/v1/report_general_ledger`, payload)
}

export const reportExportGeneralLedger = async (payload: IListBodyExportWithoutPrevDate) => {
  return await utils.HttpClient.post(`/api/v1/report_general_ledger_download`, payload, { responseType: 'blob' })
}

export const reportProfitAndLoss = async (payload: IListBodyProfitAndLoss) => {
  return await utils.HttpClient.post(`/api/v1/report_profit_loss_statement`, payload)
}

export const reportExportProfitAndLoss = async (payload: IListBodyExportWithPrevDate) => {
  return await utils.HttpClient.post(`/api/v1/report_profit_loss_statement_download`, payload, { responseType: 'blob' })
}

export const reportBalanceSheet = async (payload: IListBodyBalanceSheet) => {
  return await utils.HttpClient.post(`/api/v1/report_balance_sheet`, payload)
}

export const reportExportBalanceSheet = async (payload: IListBodyExportWithoutPrevDate) => {
  return await utils.HttpClient.post(`/api/v1/report_balance_sheet_download`, payload, { responseType: 'blob' })
}

export const reportJournal = async (payload: IListBodyReportJournal) => {
  return await utils.HttpClient.post(`/api/v1/report_journal`, payload)
}

export const reportExportJournal = async (payload: IListBodyReportJournal) => {
  return await utils.HttpClient.post(`/api/v1/report_journal_download`, payload, { responseType: 'blob' })
}

export const getDataAnalyticAccount = async (params: queryParamsAnalyticAccount) => {
  return await utils.HttpClient.get(`/api/v1/get_analytic_account`, {
    params
  })
}

export const getDataCompany = async (page: number, pageSize: number, params: queryParamsCompany) => {
  return await utils.HttpClient.get(`/api/v1/get_company/${page}/${pageSize}`, {
    params
  })
}

export const getDataJournal = async (params: queryParamsJournal) => {
  return await utils.HttpClient.get(`/api/v1/get_account_journal`, {
    params
  })
}

export const getDataJournalGroup = async (payload: number[]) => {
  return await utils.HttpClient.post(`/api/v1/ddl_journal_group`, payload)
}

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}
