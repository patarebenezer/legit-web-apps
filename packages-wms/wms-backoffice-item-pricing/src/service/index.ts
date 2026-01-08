import * as utils from '@backoffice/utils'
import {
  IPropsAddTableMasterPrice,
  IPropsEditPrice,
  IPropsListPriceGroup,
  IPropsListToggle,
  IPropsListUOM,
  IPropsSearchProduct,
  IParamsExportData,
  IPropsListItems
} from 'src/types'

export const masterItemPricingApi = async (params: IPropsListPriceGroup) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-product-price', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.prices ? { prices: params.prices } : {})
    }
  })
}

export const getListProductApi = async (param: IPropsSearchProduct) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {}),
      ...(param.sites ? { sites: param.sites } : {})
    }
  })
}

export const getListProductApiList = async (params: any) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item', { params: params })
}

export const getListUomApi = async (params: IPropsListUOM, id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.uOMLevel ? { uOMLevel: params.uOMLevel } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const getListMasterPriceGroupApi = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-price-group')
}

export const updateListMasterPriceGroupApi = async ({ groupPriceList }: { groupPriceList: IPropsListToggle[] }) => {
  const data = {
    data: groupPriceList
  }
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/master-price-group`, data)
}

export const addListTableMasterPriceApi = async (payload: IPropsAddTableMasterPrice) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/master-product-price', payload)
}
export const getDetailMasterPriceApi = async (productId: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/master-product-price/${productId}`)
}
export const updateMasterPriceApi = async (payload: IPropsEditPrice) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/master-product-price/${payload.productId}`,
    payload
  )
}

export const getExportData = async (params: IParamsExportData) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/master-product-price-group/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.uom ? { uom: params.uom } : {}),
      ...(params.name ? { name: params.name } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-price-group/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/master-price-group/upload', params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
