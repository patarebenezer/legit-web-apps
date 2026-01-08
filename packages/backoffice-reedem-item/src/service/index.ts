import * as utils from '@backoffice/utils'
import {
  IPropsListNotification,
  IPropsAddNotification,
  IPropsReedem,
  IPropsDetailReedemItemID,
  IPropsListHistory
} from '../types'

export const reedemOnrequestGetList = async (params: IPropsListNotification) => {
  return await utils.HttpClient.get('/api/v1/backoffice/redeem', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

// export const rafflesOnRequestHistoryTable = async (id: string, params: IPropsListHistory) => {
//   return await utils.HttpClient.get(`/api/v1/backoffice/redeem/history/${id}`, {
//     params: {
//       limit: params.limit,
//       ...(params.orderBy ? { orderBy: params.orderBy } : {}),
//       pageIndex: params.pageIndex,
//       ...(params.search ? { search: params.search } : {}),
//       ...(params.sortBy ? { sortBy: params.sortBy } : {})
//     }
//   })
// }

export const rafflesOnRequestHistoryTable = async (id: string, params: IPropsListHistory) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/redeem/history/${id}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const reedemOnRequestAddItem = async (params: IPropsReedem) => {
  return await utils.HttpClient.post('/api/v1/backoffice/redeem', params)
}

export const reedemOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const reedemOnrequestVoucherCode = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/redeem/dropdown/voucher')
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const reedemOnRequestDetailData = async (params: IPropsDetailReedemItemID) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/redeem/${params.reedemItemId}`)
}

export const reedemOnRequestGetAutoFill = async (params: { voucherId: string | number }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/redeem/dropdown/${params.voucherId}`)
}

export const reedemOnRequestUpdateItem = async (params: IPropsAddNotification, id: string | undefined) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/redeem/${id}`, params)
}

export const reedemOnrequestExportListReedem = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/loyalty/export/redeem', { params, responseType: 'blob' })
}

export const reedemOnrequestExportListHistory = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/redeem/history/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const redeemItemOnrequestListTier = async (params: IPropsListNotification) => {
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

export const uploadFile = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    return await utils.HttpClient.post('/api/v1/backoffice/loyalty/import/redeem/add', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.error('error>uploadFile', error)
  }
}
