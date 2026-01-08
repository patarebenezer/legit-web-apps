import * as utils from '@backoffice/utils'
import { IPropsListStockLocation, IPropsAddStockLocation, IPropsUpdateStockLocation, IParamsExportData } from '../types'

export const stockLocationOnrequestGetList = async (params: IPropsListStockLocation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-type', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.location ? { location: params.location } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const stockLocationOnrequestAdd = async (params: IPropsAddStockLocation) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/warehouse-type', params)
  } catch (error) {
    console.log('error>> stockLocationOnrequestAdd', error)
  }
}

export const stockLocationOnrequestDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/warehouse-type/${id}`)
}

export const stockLocationOnrequestUpdate = async (params: IPropsUpdateStockLocation, id: number) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/warehouse-type/${id}`, params)
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/warehouse-type/download', {
    params: {
      ...(params.location ? { location: params.location } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-type/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/warehouse-type/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
