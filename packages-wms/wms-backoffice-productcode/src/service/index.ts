import * as utils from '@backoffice/utils'
import { IPropsListProductCode, IPropsAddProductCode, IPropsUpdateProductCode, TPropsListCoa } from '../types'

export const productCodeOnrequestGetList = async (params: IPropsListProductCode) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-product-code', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.description ? { description: params.description } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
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

export const productCodeOnrequestAdd = async (params: IPropsAddProductCode) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/master-product-code', params)
  } catch (error) {
    console.log('error>productCodeOnrequestAdd', error)
  }
}

export const productCodeOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/master-product-code/${id}`)
}

export const productCodeOnrequestUpdate = async (params: IPropsUpdateProductCode, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/master-product-code/${id}`, params)
}

export const getExportData = async (params: IPropsListProductCode) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/master-product-code/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.description ? { description: params.description } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-product-code/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/master-product-code/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
