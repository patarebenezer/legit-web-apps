import * as utils from '@backoffice/utils'
import {
  IPropsListCoinsMangement,
  IPropsGetListCategory,
  IPropsGetListBrand,
  IPropsGetListProduct,
  IPropsAddProgram,
  IPropsListSummaryCoinDetail,
  IPropsDetailCoin
} from '../types'

export const coinsListOnrequestGetList = async (params: IPropsListCoinsMangement) => {
  return await utils.HttpClient.get('/api/v1/backoffice/coin', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const coinsOnRequestListCategory = async (params: IPropsGetListCategory) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/inquireListCategory', params)
}

export const coinsOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const coinsOnRequestListCustomer = async (params: IPropsGetListProduct) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProduct', params)
}

export const coinsOnrequestAdd = async (params: IPropsAddProgram) => {
  return await utils.HttpClient.post('/api/v1/backoffice/coin', params)
}

export const coinsOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const coinsOnrequestListCategoryOutlet = async (params: any) => {
  return await utils.HttpClient.post(
    '/api/v1/core/backoffice/menuCategoryOutlet/inquireListCategoryOutletByOutletId',
    params
  )
}

export const coinsOnRequestListProduct = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProductByCategoryOutletIds', params)
}

export const coinOnRequestDetailProgram = async (params: IPropsDetailCoin) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/coin/${params.coinID}`)
}

export const coinsOnrequestUpdate = async (params: IPropsAddProgram, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/coin/${id}`, params)
}

export const coinsOnRequestCoinSummary = async (params: IPropsDetailCoin) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/coin/${params.coinID}/summary`)
}

export const coinsOnRequestListCoinSummaryDetail = async (id: string, params: IPropsListSummaryCoinDetail) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/coin/${id}/summary/detail`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const coinsOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const coinsOnrequestListTier = async (params: IPropsListCoinsMangement) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tier', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const coinsOnrequestExportListHistory = async (id: string | undefined, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/coin/history/user/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const coinsOnrequestListMenuCategory = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/parentMenuCategory/inquireListParentMenuCategory', params)
}
