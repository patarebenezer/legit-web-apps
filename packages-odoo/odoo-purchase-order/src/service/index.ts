import * as utils from '@odoo/utils'
import {
  queryParamsPOClosed,
  queryParamsPODetail,
  queryParamsPOHead,
  queryParamsPOReturDetail,
  queryParamsPOReturHead
} from 'src/types'

export const POHeadGetList = async (page: number, pageSize: number, params: queryParamsPOHead) => {
  return await utils.HttpClient.get(`/api/v1/purchase_order_header/${page}/${pageSize}`, {
    params
  })
}

export const PODetailGetList = async (page: number, pageSize: number, params: queryParamsPODetail) => {
  return await utils.HttpClient.get(`/api/v1/purchase_order_detail/${page}/${pageSize}`, {
    params
  })
}

export const POReturHeadGetList = async (page: number, pageSize: number, params: queryParamsPOReturHead) => {
  return await utils.HttpClient.get(`/api/v1/purchase_order_return_header/${page}/${pageSize}`, {
    params
  })
}

export const POReturDetailGetList = async (page: number, pageSize: number, params: queryParamsPOReturDetail) => {
  return await utils.HttpClient.get(`/api/v1/purchase_order_return_detail/${page}/${pageSize}`, {
    params
  })
}

export const POClosedGetList = async (page: number, pageSize: number, params: queryParamsPOClosed) => {
  return await utils.HttpClient.get(`/api/v1/get_status_po_closed/${page}/${pageSize}`, {
    params,
    headers: {
      'API-Key': process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const getListCompany = async () => {
  return await utils.HttpClient.get(`/api/v1/ddl_company`, {})
}

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}

export const retryJournal = async (params: string) => {
  return await utils.HttpClient.put(`/api/v1/retry_${params}`)
}
