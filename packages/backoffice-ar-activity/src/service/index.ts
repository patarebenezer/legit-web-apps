import * as utils from '@backoffice/utils'
import { IPropsListArActivity, IPropsArActivity } from 'src/types'

export const arOnrequestGetList = async (params: IPropsListArActivity) => {
  return await utils.HttpClient.get('/api/v1/backoffice/ar/activity', { params })
}

export const arOnRequestAddActivity = async (params: IPropsArActivity) => {
  return await utils.HttpClient.post('/api/v1/backoffice/ar/activity', params)
}

export const arOnRequestEditActivity = async (activityId: string, params: IPropsArActivity) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/ar/activity/${activityId}`, params)
}

export const arOnRequestDeactivateActivity = async (activityId: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/ar/activity/${activityId}/manual`)
}

export const arOnRequestAddManualTriggerActivity = async (activityId: string, params: IPropsArActivity) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/ar/activity/${activityId}/manual`, params)
}

export const arOnRequestGetDetail = async (activityId: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/ar/activity/${activityId}`)
}

export const arOnRequestGetDetailManualTrigger = async (activityId: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/ar/activity/${activityId}/manual`)
}

export const arOnRequestEventList = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/event/dropdown')
}

export const arOnRequestListBrand = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const arOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const arOnrequestListCategoryOutlet = async (params: any) => {
  return await utils.HttpClient.post(
    '/api/v1/core/backoffice/menuCategoryOutlet/inquireListCategoryOutletByOutletId',
    params
  )
}

export const arOnrequestListCategoryGroup = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/groupCategory')
}

export const arOnrequestListCategoryGeneral = async (payload: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/categoryGeneralByCategoryGroups', payload)
}

export const arOnrequestListProduct = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProductByCategoryOutletIds', params)
}

export const arOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const arOnrequestListTier = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tier', { params })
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

export const arOnRequestFindCustomer = async (params: { value: string }) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user/event/topUp', {
    params: {
      ...(params.value ? { value: params.value } : {})
    }
  })
}

export const arOnrequestFindTokenBalance = async (params: { userId: string; eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/user/balance/${params.userId}`, {
    params: {
      eventId: params.eventId
    }
  })
}

export const arOnRequestListHistoryManualTrigger = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/ar/activity/${id}/manual/history`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const arOnrequestGetListCharacters = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/ar/character/dropdown')
}

export const arOnrequestGetListMarker = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/ar/activity/dropdown/marker')
}

export const arOnrequestExportListHistory = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/export/activity/history/${id}`, {
    params,
    responseType: 'blob'
  })
}
