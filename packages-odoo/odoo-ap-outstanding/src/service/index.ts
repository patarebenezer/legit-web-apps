import * as utils from '@odoo/utils'
import {
  IListParamsBill,
  IListParamsPayment,
  bodyDataPayment,
  bodyParamsCreateBill,
  queryParamsJournal
} from 'src/types'

export const getDataBill = async (params: IListParamsBill) => {
  return await utils.HttpClient.get(`/api/v1/get_bill`, {
    params
  })
}

export const createBill = async (params: bodyParamsCreateBill) => {
  return await utils.HttpClient.post('/api/v1/bulk_journal_bill', params)
}

export const getDataPayment = async (params: IListParamsPayment) => {
  return await utils.HttpClient.get(`/api/v1/get_payment`, {
    params
  })
}

export const createPayment = async (params: bodyDataPayment) => {
  return await utils.HttpClient.post('/api/v1/bulk_payment', params)
}

export const getDataJournal = async (params: queryParamsJournal) => {
  return await utils.HttpClient.get(`/api/v1/get_account_journal`, {
    params
  })
}

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}
