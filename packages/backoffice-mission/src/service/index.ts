import * as utils from '@backoffice/utils'
import {
  IPropsListMisson,
  IPropsGetListBrand,
  IPropsGetListProduct,
  IPropsMission,
  IPropsTask,
  IPropsDetailTasks
} from '../types'

export const missionOnRequestListTable = async (params: IPropsListMisson) => {
  return await utils.HttpClient.get('/api/v1/backoffice/mission', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const missionOnRequestAdd = async (params: IPropsMission) => {
  return await utils.HttpClient.post('/api/v1/backoffice/mission', params)
}

export const missionOnRequestAddTask = async (params: IPropsTask) => {
  return await utils.HttpClient.post('/api/v1/backoffice/mission/task', params)
}

export const missionOnRequestDetailMission = async (params: { missionID: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/${params.missionID}`)
}

export const missionOnRequestListTask = async (params: { missionID: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/task/${params.missionID}`)
}

export const missionOnrequestUpdate = async (params: IPropsMission, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/mission/${id}`, params)
}

export const missionOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const coinsOnRequestListCustomer = async (params: IPropsGetListProduct) => {
  return await utils.HttpClient.post('/core/backoffice/product/inquireListProduct', params)
}

export const missionOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const missionOnrequestListCategoryOutlet = async (params: any) => {
  return await utils.HttpClient.post(
    '/api/v1/core/backoffice/menuCategoryOutlet/inquireListCategoryOutletByOutletId',
    params
  )
}

export const missionOnrequestListCategoryGroup = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/groupCategory')
}

export const missionOnRequestListCategoryGeneral = async (payload: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/categoryGeneralByCategoryGroups', payload)
}

export const missionOnRequestListProduct = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProductByCategoryOutletIds', params)
}

export const missionOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const missionOnrequestListVoucherActive = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/dropdown/active')
}

export const missionOnrequestListTier = async (params: IPropsListMisson) => {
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

export const tasksOnrequestDelete = async (params: IPropsDetailTasks) => {
  return await utils.HttpClient.delete(`/api/v1/backoffice/mission/task/${params.tasksId}`)
}

export const tasksOnRequestDetail = async (params: { tasksId: string | undefined }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/task/${params.tasksId}`)
}

export const tasksOnrequestUpdate = async (params: IPropsTask, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/mission/task/${id}`, params)
}

export const missionOnRequestListHistory = async (id: string, params: IPropsListMisson) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/history/${id}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const missionOnRequestListAllHistory = async (
  userId: string | undefined,
  missionId: string,
  params: IPropsListMisson
) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/history/${missionId}/${userId}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const missionOnrequestExportListMission = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/mission/export', { params, responseType: 'blob' })
}

export const missionOnrequestExportListHistory = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/export/history/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const missionOnRequestVoucherCode = async (params: { transactionType: string }) => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/dropdown/mission', { params })
}

export const taskOnRequestVoucherCode = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/dropdown/mission')
}

export const missionOnrequestListContentNotification = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/notification/dropdown/autoPushNotification')
}

export const missionOnrequestExportReportNotification = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/mission/export/notification/${id}`, {
    params,
    responseType: 'blob'
  })
}
