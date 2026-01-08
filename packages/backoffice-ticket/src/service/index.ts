import * as utils from '@backoffice/utils'
import { IPropsListTicket, IPropsTicket, IPropsExportFile, IPropsEvent, IPropsLanding } from '../types'

export const eventOnrequestGetList = async (params: IPropsListTicket) => {
  return await utils.HttpClient.get('/api/v1/event/backoffice', { params })
}

export const ticketOnrequestGetList = async (params: IPropsListTicket) => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket', { params })
}

export const ticketOnrequestExportList = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/redeem/history`, {
    params,
    responseType: 'blob'
  })
}

export const ticketOnRequestEventList = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/event/dropdown')
}

export const ticketOnRequestCategoryTicket = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/category/dropdown')
}

export const ticketOnRequestAddTicket = async (params: IPropsTicket, eventId: string) => {
  return await utils.HttpClient.post(`/api/v1/event/backoffice/${eventId}/ticket`, params)
}

export const eventOnRequestAddLandingPage = async (params: IPropsLanding, eventId: string) => {
  return await utils.HttpClient.post(`/api/v1/event/backoffice/${eventId}/landingPage`, params)
}

export const eventOnRequestUpdate = async (params: IPropsEvent, eventId: string) => {
  return await utils.HttpClient.put(`/api/v1/event/backoffice/${eventId}`, params)
}

export const eventOnRequestAddEvent = async (params: IPropsEvent) => {
  return await utils.HttpClient.post('/api/v1/event/backoffice', params)
}

export const eventOnrequestGetListTicket = async (params: IPropsListTicket, eventId: string) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${eventId}/ticket`, { params })
}

export const eventOnrequestGetListTicketHistory = async (params: IPropsListTicket, eventId: string) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${eventId}/ticket/transactionHistory`, { params })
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

export const ticketOnRequestDetailData = async (params: { ticketId: string; eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${params.eventId}/ticket/${params.ticketId}`)
}

export const eventOnRequestDetailLandingPage = async (params: { eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${params.eventId}/landingPage`)
}

export const eventOnRequestDetailData = async (params: { eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${params.eventId}`)
}

export const ticketOnRequestEditTicket = async (params: IPropsTicket, eventId: string, ticketId: string) => {
  return await utils.HttpClient.put(`/api/v1/event/backoffice/${eventId}/ticket/${ticketId}`, params)
}

export const ticketOnRequestDeleteData = async (params: { ticketId: string | undefined; eventId: string }) => {
  return await utils.HttpClient.delete(`/api/v1/event/backoffice/${params.eventId}/ticket/${params.ticketId}`)
}

export const eventOnRequestDeleteData = async (params: { eventId: string | undefined }) => {
  return await utils.HttpClient.delete(`/api/v1/event/backoffice/${params.eventId}`)
}

export const ticketOnrequestListTier = async (params: IPropsListTicket) => {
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

export const ticketOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const eventOnrequestGetListCheckIn = async (params: IPropsListTicket, eventId: string) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${eventId}/checkIn`, { params })
}

export const eventOnScanQr = async (params: { qrString: string }, eventId: string) => {
  return await utils.HttpClient.post(`/api/v1/event/backoffice/${eventId}/ticket/qr/scan`, params)
}

export const ticketHistoryOnrequestExportList = async (eventId: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/export/${eventId}/ticket/transactionHistory`, {
    params,
    responseType: 'blob'
  })
}

export const eventOnrequestExportListCheckIn = async (eventId: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/export/${eventId}/checkIn`, {
    params,
    responseType: 'blob'
  })
}
