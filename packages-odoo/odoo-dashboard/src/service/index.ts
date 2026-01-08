import * as utils from '@odoo/utils'
import { baseParams } from 'src/types'

export const getListDashboardType = async (token: string, params: baseParams) => {
  return await utils.HttpClient.get(`/api/v1/dashboard_transaction_type`, {
    params,
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}

export const getListDashboardPO = async (token: string, params: baseParams) => {
  return await utils.HttpClient.get(`/api/v1/dashboard_purchase_order`, {
    params,
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}

export const getListDashboardSO = async (token: string, params: baseParams) => {
  return await utils.HttpClient.get(`/api/v1/dashboard_sales_order`, {
    params,
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}
