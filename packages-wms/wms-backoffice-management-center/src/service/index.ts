import * as utils from '@backoffice/utils'
import { IPropsListManagementCenter, IFormInput, IParamsUpdate, IParamsExportData } from 'src/types'

export const getManagementList = async (params: IPropsListManagementCenter) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/management-center', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.managementCode ? { managementCode: params.managementCode } : {}),
      ...(params.managementName ? { managementName: params.managementName } : {})
    }
  })
}

export const postSubmitAddManagement = async (params: IFormInput) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/management-center', params)
}

export const getDetailManagement = async (managementCenterId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/management-center/detail/${managementCenterId}`
  )
}

export const putUpdateManagement = async (managementCenterId: string, params: IParamsUpdate) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/management-center/${managementCenterId}`,
    params
  )
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/management-center/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/management-center/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/management-center/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
