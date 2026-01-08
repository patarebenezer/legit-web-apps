import * as utils from '@backoffice/utils'
import { IPropsListTransaction, IPropsCalculateCoins, IPropsListDelivery } from '../types'

export const transactionOnrequestGetList = async (params: IPropsListTransaction) => {
  return await utils.HttpClient.get('/api/v1/backoffice/order/inquireTransactionHistory', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.cartId ? { cartId: params.cartId } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      startEnd: params.startEnd,
      startPeriod: params.startPeriod
    }
  })
}

export const transactionOnrequestGetListHistory = async (params: IPropsListTransaction) => {
  return await utils.HttpClient.get('/api/v1/backoffice/order/transactionHistory', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      isFetchCount: params.isFetchCount,
      endDate: params.startEnd,
      isFetchData: params.isFetchData,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      startDate: params.startPeriod
    }
  })
}
export const calculateCoins = async (params: IPropsCalculateCoins) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/coin/calculate/${params.cartId}`)
}

export const deliveryOnrequestGetList = async (params: IPropsListDelivery) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/order/${params.cartId}/tracking`)
}

export const finishByOutlet = async (params: IPropsCalculateCoins) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/order/finishByOutlet/confirm`, params)
}

export const recalculateCoins = async (params: IPropsCalculateCoins) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/order/recalculateCoin`, params)
}

export const transactionOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/order/export/transactionHistory`, {
    params,
    responseType: 'blob'
  })
}
