import * as utils from '@odoo/utils'
import { queryParamsSODetail, queryParamsSOHead, queryParamsSOReturHead } from 'src/types'

export const SOHeaderGetList = async (page: number, pageSize: number, params: queryParamsSOHead) => {
  return await utils.HttpClient.get(`/api/v1/sales_order_header/${page}/${pageSize}`, {
    params
  })
}

export const SODetailGetList = async (page: number, pageSize: number, params: queryParamsSODetail) => {
  return await utils.HttpClient.get(`/api/v1/sales_order_detail/${page}/${pageSize}`, {
    params
  })
}

export const SOReturHeadGetList = async (page: number, pageSize: number, params: queryParamsSOReturHead) => {
  return await utils.HttpClient.get(`/api/v1/sales_order_return_header/${page}/${pageSize}`, {
    params
  })
}

export const SOReturDetailGetList = async (page: number, pageSize: number, params: queryParamsSODetail) => {
  return await utils.HttpClient.get(`/api/v1/sales_order_return_detail/${page}/${pageSize}`, {
    params
  })
}

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}

export const retryJournal = async (params: string) => {
  return await utils.HttpClient.put(`/api/v1/retry_${params}`)
}
