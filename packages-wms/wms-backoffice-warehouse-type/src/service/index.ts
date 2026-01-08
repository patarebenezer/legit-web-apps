import * as utils from '@backoffice/utils'
import { IPropsListWarehousePersona, IFormInput, IParamsUpdate } from 'src/types'

export const getWarehousePersonaList = async (params: IPropsListWarehousePersona) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-persona', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.warehousePersonaCode ? { warehousePersonaCode: params.warehousePersonaCode } : {}),
      ...(params.warehousePersonaName ? { warehousePersonaName: params.warehousePersonaName } : {})
    }
  })
}

export const postSubmitAddWarehousePersona = async (params: IFormInput) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/warehouse-persona', params)
}

export const getDetailWarehousePersona = async (warehousePersonaId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/warehouse-persona/detail/${warehousePersonaId}`
  )
}

export const putUpdateWarehousePersona = async (warehousePersonaId: string, params: IParamsUpdate) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/warehouse-persona/${warehousePersonaId}`,
    params
  )
}

export const getExportData = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/warehouse-persona/download', {
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-persona/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/warehouse-persona/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
