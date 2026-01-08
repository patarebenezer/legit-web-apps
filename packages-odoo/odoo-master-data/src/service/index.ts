import * as utils from '@odoo/utils'
import {
  queryParamsCompany,
  queryParamsPartner,
  queryParamsProductCateg,
  queryParamsProduct,
  queryParamsAnalyticAccount,
  queryParamsJournal,
  queryParamsAccount,
  queryParamsWarehouse,
  queryParamsTax,
  queryParamsPaymentTerms,
  queryParamsUom,
  queryParamsReason,
  bodyParamsCreateReason,
  bodyParamsUpdateReason,
  IListParamsUom,
  queryParamsAnalyticPlan
} from 'src/types'

export const getDataCompany = async (page: number, pageSize: number, params: queryParamsCompany) => {
  return await utils.HttpClient.get(`/api/v1/get_company/${page}/${pageSize}`, {
    params
  })
}

export const getDataPartner = async (page: number, pageSize: number, params: queryParamsPartner) => {
  return await utils.HttpClient.get(`/api/v1/get_partner/${page}/${pageSize}`, {
    params
  })
}

export const getDataProductCategory = async (page: number, pageSize: number, params: queryParamsProductCateg) => {
  return await utils.HttpClient.get(`/api/v1/get_product_category/${page}/${pageSize}`, {
    params
  })
}

export const getDataProduct = async (page: number, pageSize: number, params: queryParamsProduct) => {
  return await utils.HttpClient.get(`/api/v1/get_product/${page}/${pageSize}`, {
    params
  })
}

export const getDataAnalyticAccount = async (params: queryParamsAnalyticAccount) => {
  return await utils.HttpClient.get(`/api/v1/get_analytic_account`, {
    params
  })
}

export const getDataAnalyticPlan = async (page: number, pageSize: number, params: queryParamsAnalyticPlan) => {
  return await utils.HttpClient.get(`/api/v1/get_analytic_plan/${page}/${pageSize}`, {
    params
  })
}

export const getDataJournal = async (params: queryParamsJournal) => {
  return await utils.HttpClient.get(`/api/v1/get_account_journal`, {
    params
  })
}

export const getDataAccount = async (params: queryParamsAccount) => {
  return await utils.HttpClient.get(`/api/v1/get_account`, {
    params,
    headers: {
      'API-Key': process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const getDataWarehouse = async (page: number, pageSize: number, params: queryParamsWarehouse) => {
  return await utils.HttpClient.get(`/api/v1/get_stock_warehouse/${page}/${pageSize}`, {
    params
  })
}

export const getDataTax = async (page: number, pageSize: number, params: queryParamsTax) => {
  return await utils.HttpClient.get(`/api/v1/get_tax/${page}/${pageSize}`, {
    params,
    headers: {
      'API-Key': process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const getDataPaymentTerms = async (page: number, pageSize: number, params: queryParamsPaymentTerms) => {
  return await utils.HttpClient.get(`/api/v1/get_payment_term/${page}/${pageSize}`, {
    params,
    headers: {
      'API-Key': process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const getDataUom = async (page: number, pageSize: number, params: queryParamsUom) => {
  return await utils.HttpClient.get(`/api/v1/get_uom/${page}/${pageSize}`, {
    params
  })
}

export const getDataUomCategory = async (params: IListParamsUom) => {
  return await utils.HttpClient.get(`/api/v1/get_uom_category`, {
    params
  })
}

export const getDataReason = async (page: number, pageSize: number, params: queryParamsReason) => {
  return await utils.HttpClient.get(`/api/v1/get_reason/${page}/${pageSize}`, {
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

export const syncDataTable = async (params: string) => {
  return await utils.HttpClient.post(`/api/v1/sync_${params}`, '', {})
}

export const createReason = async (params: bodyParamsCreateReason) => {
  return await utils.HttpClient.post('/api/v1/post_reason', params)
}

export const updateReason = async (params: bodyParamsUpdateReason) => {
  return await utils.HttpClient.put('/api/v1/put_reason', params)
}
