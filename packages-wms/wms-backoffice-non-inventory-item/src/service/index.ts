import * as utils from '@backoffice/utils'
import {
  IPropsQueryParams,
  IPayloadAddNonInventoryItem,
  IPayloadEditNonInventoryItem,
  IParamsExportData
} from 'src/types'

const apiUrlnonInventoryItem = '/api/supply-chain/v1/backoffice/inventory/non-inventory-product'
const apiUrlMasterProductCode = '/api/supply-chain/v1/backoffice/inventory/master-product-code'
const apiUrlMeasureController = '/api/supply-chain/v1/backoffice/inventory/unit-of-measure'

export const getListDataTable = async (params: IPropsQueryParams) => {
  return await utils.HttpClient.get(apiUrlnonInventoryItem, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.unitCost ? { unitCost: params.unitCost } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

// add site
export const postAddNonInventoryItem = async (payload: IPayloadAddNonInventoryItem) => {
  return await utils.HttpClient.post(apiUrlnonInventoryItem, payload)
}

export const getProductCodeList = async (searchParams: string) => {
  return await utils.HttpClient.get(apiUrlMasterProductCode, {
    params: {
      ...(searchParams ? { search: searchParams } : {})
    }
  })
}

export const getMeasureList = async (searchParams: string) => {
  return await utils.HttpClient.get(apiUrlMeasureController, {
    params: {
      ...(searchParams ? { search: searchParams } : {})
    }
  })
}

export const getDetailuseGetDetailNonInventoryItem = async (niiId: string) => {
  return await utils.HttpClient.get(`${apiUrlnonInventoryItem}/${niiId}`)
}

export const postPostEditNonInventoryItem = async (niiId: string, payload: IPayloadEditNonInventoryItem) => {
  return await utils.HttpClient.put(`${apiUrlnonInventoryItem}/${niiId}`, payload)
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/non-inventory-product/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.uom ? { uom: params.uom } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get(apiUrlnonInventoryItem + '/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(apiUrlnonInventoryItem + '/upload', params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
