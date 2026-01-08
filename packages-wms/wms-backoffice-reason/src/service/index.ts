import * as utils from '@backoffice/utils'
import { IPropsListReason, IPropsAddReason, IParamsExportData } from '../types'

export const reasonOnRequestGetList = async (params: IPropsListReason) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-reason', {
    params: {
      limit: params.limit,
      orderBy: params.orderBy,
      pageIndex: params.pageIndex,
      sortBy: params.sortBy,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {})
    }
  })
}

export const reasonOnRequestAdd = async (params: IPropsAddReason) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/master-reason', params)
}

export const reasonOnRequestUpdate = async (masterReasonId: string, params: IPropsAddReason) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/master-reason/${masterReasonId}`, params)
}

export const reasonOnRequestDetail = async (masterReasonId: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/master-reason/${masterReasonId}`)
}

export const reasonOnRequestGetListModule = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-module')
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/reason/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-reason/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/master-reason/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
