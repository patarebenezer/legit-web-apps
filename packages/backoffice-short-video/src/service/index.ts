import * as utils from '@backoffice/utils'
import {
  IPropsList,
  IPropsDeleteShortVideo,
  IPropsListCustomerGroup,
  IPropsGetListBrand,
  IListShortVideo,
  IPropsListPreferences,
  IPropsHide
} from '../types'

export const shortVideoOnRequestListTable = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/story', {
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

export const shortVideoOnrequestDelete = async (params: IPropsDeleteShortVideo) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/story/${params.storyId}`)
}

export const shortVideoOnRequestAdd = async (params: IListShortVideo) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/story', params)
}

export const videoUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/contents', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const shortVideoOnrequestGetDropdownPosition = async () => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/story/dropdown/position`)
}

export const shortVideoOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const shortVideoOnrequestListCustomerGroup = async (params: IPropsListCustomerGroup) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const shortVideoOnrequestListPreferences = async (params: IPropsListPreferences) => {
  return await utils.HttpClient.post(`/api/v1/core/backoffice/preference/inquireListPreference`, params)
}

export const shortVideoOnRequestDetail = async (params: { storyId: string }) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/story/${params.storyId}`)
}

export const shortVideoOnRequestUpdate = async (params: IListShortVideo) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/story`, params)
}

export const shortVideoOnRequestListSummaryDetail = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/story/${id}/dashboard`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const shortVideoOnrequestExportListVideo = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/core/export/story', { params, responseType: 'blob' })
}

export const shortVideoOnrequestExportListHistory = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/core/export/story/${id}/comment`, {
    params,
    responseType: 'blob'
  })
}

export const shortVideoOnRequestHide = async (params: IPropsHide) => {
  return await utils.HttpClient.post(`/api/v1/core/backoffice/story/comment/${params?.storyCommentId}/hide`)
}

export const shortVideoOnrequestDeleteComment = async (params: IPropsHide) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/story/comment/${params.storyCommentId}`)
}
