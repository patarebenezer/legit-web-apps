import * as utils from '@backoffice/utils'
import { IPropsListContent, IPropsContent, IPropsDeleteContent } from '../types'

export const contentListOnrequestGetList = async (params: IPropsListContent) => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/content', {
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

export const contentOnRequestAdd = async (params: IPropsContent) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/content', params)
}

export const contentOnRequestUpdate = async (params: IPropsContent) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/content`, params)
}

export const contentOnRequestDetail = async (params: { contentId: string }) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/content/${params.contentId}`)
}

export const contentOnrequestDelete = async (params: IPropsDeleteContent) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/content/${params.contentId}`)
}
