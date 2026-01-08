import * as utils from '@odoo/utils'
import {
  queryParamsAutoSalesPosDetail,
  queryParamsJournalDetail,
  queryParamsJournalHead,
  queryParamsJournalHrPcDetail,
  queryParamsJournal,
  queryParamsJournalHrPcTrxHead
} from 'src/types'

export const journalHeaderGetList = async (page: number, pageSize: number, params: queryParamsJournalHead) => {
  return await utils.HttpClient.get(`/api/v1/journal_header/${page}/${pageSize}`, {
    params
  })
}

export const journalDetailGetList = async (page: number, pageSize: number, params: queryParamsJournalDetail) => {
  return await utils.HttpClient.get(`/api/v1/journal_detail/${page}/${pageSize}`, {
    params
  })
}

export const journalHrHeaderGetList = async (page: number, pageSize: number, params: queryParamsJournalHrPcTrxHead) => {
  return await utils.HttpClient.get(`/api/v1/journal_hr_header/${page}/${pageSize}`, {
    params
  })
}

export const journalHrDetailGetList = async (page: number, pageSize: number, params: queryParamsJournalHrPcDetail) => {
  return await utils.HttpClient.get(`/api/v1/journal_hr_detail/${page}/${pageSize}`, {
    params
  })
}

export const journalPcHeaderGetList = async (page: number, pageSize: number, params: queryParamsJournalHrPcTrxHead) => {
  return await utils.HttpClient.get(`/api/v1/journal_pc_header/${page}/${pageSize}`, {
    params
  })
}

export const journalPcDetailGetList = async (page: number, pageSize: number, params: queryParamsJournalHrPcDetail) => {
  return await utils.HttpClient.get(`/api/v1/journal_pc_detail/${page}/${pageSize}`, {
    params
  })
}

export const journalTrxHeaderGetList = async (
  page: number,
  pageSize: number,
  params: queryParamsJournalHrPcTrxHead
) => {
  return await utils.HttpClient.get(`/api/v1/journal_trx_header/${page}/${pageSize}`, {
    params
  })
}

export const journalTrxDetailGetList = async (page: number, pageSize: number, params: queryParamsJournalHrPcDetail) => {
  return await utils.HttpClient.get(`/api/v1/journal_trx_detail/${page}/${pageSize}`, {
    params
  })
}

export const journalAutoSalesPosHeaderGetList = async (
  page: number,
  pageSize: number,
  params: queryParamsJournalHead
) => {
  return await utils.HttpClient.get(`/api/v1/journal_pos_header/${page}/${pageSize}`, {
    params
  })
}

export const journalAutoSalesPosDetailGetList = async (
  page: number,
  pageSize: number,
  params: queryParamsAutoSalesPosDetail
) => {
  return await utils.HttpClient.get(`/api/v1/journal_pos_detail/${page}/${pageSize}`, {
    params
  })
}

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}

export const bulkJournal = async (val: any) => {
  let data: any = new FormData()
  data.append(`file`, val.file[0])

  return await utils.HttpClient.post(`api/v1/${val.title}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const getDataJournal = async (params: queryParamsJournal) => {
  return await utils.HttpClient.get(`/api/v1/get_account_journal`, {
    params
  })
}

export const retryJournal = async (params: string) => {
  return await utils.HttpClient.put(`/api/v1/retry_${params}`)
}
