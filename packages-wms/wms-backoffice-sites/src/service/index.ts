import * as utils from '@backoffice/utils'
import { IPropsQueryParamsSites, IPayloadAddSites, IParamsExport } from 'src/types'

const apiUrlSites = '/api/supply-chain/v1/backoffice/inventory/sites'
const apiUrlMasterWarehouse = '/api/supply-chain/v1/backoffice/inventory/master-warehouse'

export const getListDataTable = async (params: IPropsQueryParamsSites) => {
  return await utils.HttpClient.get(apiUrlSites, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.sitesCode ? { sitesCode: params.sitesCode } : {}),
      ...(params.sitesName ? { sitesName: params.sitesName } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

// add site
export const postAddSite = async (payload: IPayloadAddSites) => {
  return await utils.HttpClient.post(apiUrlSites, payload)
}

export const getWarehouseList = async () => {
  return await utils.HttpClient.get(apiUrlMasterWarehouse + '/get-list')
}

export const getDetailSite = async (siteId: string) => {
  return await utils.HttpClient.get(`${apiUrlSites}/detail/${siteId}`)
}

export const postEditSite = async (siteId: string, payload: IPayloadAddSites) => {
  return await utils.HttpClient.put(`${apiUrlSites}/${siteId}`, payload)
}

export const getExportData = async (params: IParamsExport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/sites/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get(apiUrlSites + '/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(apiUrlSites + '/upload', params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
