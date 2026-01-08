import * as utils from '@backoffice/utils'
import { IPropsListCustomer, IPropsAddCustomer, IPropsUpdateCustomer, IParamsExportData, TPropsListCoa } from '../types'

export const customerOnrequestGetList = async (params: IPropsListCustomer) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/customer', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.address ? { address: params.address } : {}),
      ...(params.price ? { price: params.price } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const customerOnrequestAdd = async (params: IPropsAddCustomer) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/customer', params)
  } catch (error) {
    console.log('error>customerOnrequestAdd', error)
  }
}

export const customerOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/customer/${id}`)
}

export const customerOnrequestUpdate = async (params: IPropsUpdateCustomer, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/customer/${id}`, params)
}

export const customerPriceGroup = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-price-group')
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/customer/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.address ? { address: params.address } : {}),
      ...(params.priceGroupNumber ? { priceGroupNumber: params.priceGroupNumber } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/customer/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/customer/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

export const getListTax = async (name: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/customer/get-tax', {
    params: {
      ...(name ? { name: name } : {})
    }
  })
}

export const getListPaymentTerm = async (name: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/customer/get-payment-term', {
    params: {
      ...(name ? { name: name } : {})
    }
  })
}

export const getListCoaAccount = async (params: TPropsListCoa) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/account', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}
