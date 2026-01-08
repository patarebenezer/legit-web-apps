import * as utils from '@backoffice/utils'
import {
  IPropsGetListOutlet,
  IPropsAddEvent,
  IPropsListToken,
  IPropsGetEvent,
  IPropsDeleteEvent,
  IPropsDetailEvent,
  IPropsEditEvent,
  IPropsTokenFooma,
  IPropsCheckEventQueueDisplay,
  IPropsGetListBufferTimeRequest,
  IPropsUpdateListBufferTimeRequest,
  IPropsGetListMenuProcessingTimeRequest,
  IPropsUpdateListMenuProcessingTimeRequest
} from '../types'

export const eventOnRequestDataOutlet = async (params: IPropsGetListOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutlet', params)
}

export const eventOnRequestAddEvent = async (params: IPropsAddEvent) => {
  return await utils.HttpClient.post('api/outlet/v2/core/backoffice/event/addEvent', params)
}

export const eventOnRequestListToken = async (params: IPropsListToken) => {
  return await utils.HttpClient.post('api/outlet/v2/core/backoffice/outlet/listToken', params)
}

export const eventOnRequestListEvent = async (params: IPropsGetEvent) => {
  return await utils.HttpClient.post('api/outlet/v2/core/backoffice/event/inquireListEvent', params)
}

export const eventOnRequestDeleteEvent = async (params: IPropsDeleteEvent) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/event/${params.id}`)
}

export const eventOnRequestDetailEvent = async (params: IPropsDetailEvent) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/event/${params.id}`)
}

export const eventOnRequestUpdateEvent = async (params: IPropsEditEvent) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/event/updateEvent`, params)
}

export const eventFoomaOnRequestEventToken = async (params: IPropsTokenFooma) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/pos/list/event?status=${params.status}`)
}

export const checkEventQueueDisplay = async (params: IPropsCheckEventQueueDisplay) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/event/checkEventQueueDisplay`, params)
}

export const getListBufferTime = async (params: IPropsGetListBufferTimeRequest) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/event/getListEventOutlet', params)
}

export const updateListBufferTime = async (params: IPropsUpdateListBufferTimeRequest) => {
  return await utils.HttpClient.put('/api/outlet/v2/core/backoffice/event/updateListEventOutlet', params)
}

export const getListMenuProcessingTime = async (params: IPropsGetListMenuProcessingTimeRequest) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/event/getListEventMenu', params)
}

export const updateListMenuProcessingTime = async (params: IPropsUpdateListMenuProcessingTimeRequest) => {
  return await utils.HttpClient.put('/api/outlet/v2/core/backoffice/event/updateListEventMenu', params)
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {}
}
