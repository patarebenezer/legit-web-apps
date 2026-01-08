import * as utils from '@backoffice/utils'
import {
  IPropsAddCustomerList,
  IPropsListCustomerList,
  IPropsUpdateCustomerList,
  IPropsListTier,
  IPropsListTransaction,
  IPropsListCoins,
  IPropsListAddress,
  IPropsListPreferences,
  IPropsListFavorite,
  IPropsListTokenHistory,
  IPropsExportFile,
  IPropsListmenuRecommendation
} from '../types'

export const customerListOnrequestGetList = async (params: IPropsListCustomerList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestAdd = async (params: IPropsAddCustomerList) => {
  try {
    return await utils.HttpClient.post('/api/v1/backoffice/user', params)
  } catch (error) {
    console.log('error>customerListOnrequestAdd', error)
  }
}

export const customerListOnrequestDetailBrandGroup = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/user/${id}`)
}

export const customerListOnrequestUpdate = async (params: IPropsUpdateCustomerList, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/user/${id}`, params)
}

export const customerListOnrequestGetTier = async (params: IPropsListTier) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tier', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListTransaction = async (params: IPropsListTransaction, id: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/order/user/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListCoins = async (params: IPropsListCoins, id: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/coin/user/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListFavorite = async (params: IPropsListFavorite, id: string) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/product/${id}/favorite`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListMenuRecomendation = async (
  params: IPropsListmenuRecommendation,
  id: string
) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/personalized/product/user/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.timeCategory ? { timeCategory: params.timeCategory } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListPreferences = async (params: IPropsListPreferences, id: string) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/preference/user/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListAddress = async (params: IPropsListAddress, id: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/user/${id}/address`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerListOnrequestGetListToken = async (id: string, params: IPropsListTokenHistory) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/user/${id}`, { params })
}

export const customerListOnrequestGetTokenBalance = async (id: string, params: { eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/user/balance/${id}`, { params })
}

export const customerCoinHistoryExport = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/customer/coin/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const customerTokenHistoryExport = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/export/token/user/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const customerDeliveryAddressExport = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/user/export/${id}/address`, {
    params,
    responseType: 'blob'
  })
}

export const customerFavoriteExport = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`api/v1/backoffice/core/export/product/${id}/favorite`, {
    params,
    responseType: 'blob'
  })
}

export const customerPreferenceExport = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/core/export/preference/user/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const customerTransactionExport = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/order/export/user/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const customerMenuRecomendation = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/core/export/personalized/product/user/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const customerListExport = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user/export', { params, responseType: 'blob' })
}

export const customerOnRequestEventList = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/event/dropdown')
}
