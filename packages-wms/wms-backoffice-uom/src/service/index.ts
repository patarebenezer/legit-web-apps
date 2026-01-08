import * as utils from '@backoffice/utils'
import { IPropsListUom, IPropsAddUom, IPropsUpdateUom, IParamsExportData } from '../types'

export const uomOnrequestGetList = async (params: IPropsListUom) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/unit-of-measure', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.value ? { value: params.value } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.isBaseUOM ? { isBaseUOM: params.isBaseUOM } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      sortBy: 'desc'
    }
  })
}

export const uomOnrequestAdd = async (params: IPropsAddUom) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/unit-of-measure', params)
  } catch (error) {
    console.log('error>variantOnrequestAdd', error)
  }
}

export const uomOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/unit-of-measure/${id}`)
}

export const uomOnrequestUpdate = async (params: IPropsUpdateUom, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/unit-of-measure/${id}`, params)
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/unit-of-measure/download', {
    params: {
      ...(params.value ? { value: params.value } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.isBaseUOM ? { isBaseUOM: params.isBaseUOM } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/unit-of-measure/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/unit-of-measure/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
