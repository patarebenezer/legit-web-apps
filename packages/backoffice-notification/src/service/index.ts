import * as utils from '@backoffice/utils'
import { IPropsListNotification, IPropsAddNotification, IPropsDetailNotificationID } from '../types'

export const notificationtOnrequestGetList = async (params: IPropsListNotification) => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/notification', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const notificationOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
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

export const notificationOnRequestAddNotification = async (params: IPropsAddNotification) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/notification', params)
}

export const notificationOnRequestDetailNotification = async (params: IPropsDetailNotificationID) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/notification/${params.notificationId}`)
}

export const notificationOnRequestHistory = async (params: IPropsDetailNotificationID) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/inbox/${params.notificationId}`)
}

export const notificationOnRequestUpdateDetailNotification = async (params: IPropsAddNotification, id: string) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/notification/${id}`, params)
}

export const notificationOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/core/export/notification', { params, responseType: 'blob' })
}
