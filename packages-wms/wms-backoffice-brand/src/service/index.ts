import * as utils from '@backoffice/utils'
import { IPropsListBrand, IParamsUpdate, IParamsExport, TParamsAdd } from 'src/types'

export const getBrandList = async (params: IPropsListBrand) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/brand', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.brandName ? { brandName: params.brandName } : {}),
      ...(params.sitesCode ? { sitesCode: params.sitesCode } : {})
    }
  })
}

export const postSubmitAddBrand = async (params: TParamsAdd) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/brand', params)
}

export const getDetailBrand = async (brandId: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/brand/detail/${brandId}`)
}

export const putUpdateBrand = async (brandId: string, params: IParamsUpdate) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/brand/${brandId}`, params)
}

export const getExportData = async (params: IParamsExport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/brand/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/brand/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/brand/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

export const getListDropdownSites = async (sitesCode: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sites', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(sitesCode ? { sitesCode } : {})
    }
  })
}
