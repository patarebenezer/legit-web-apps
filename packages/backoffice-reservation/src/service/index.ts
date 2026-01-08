import * as utils from '@backoffice/utils'
import {
  IPropsDetail,
  IPropsDetailReservation,
  IPropsGetListBrand,
  IPropsList,
  IPropsMessage,
  IPropsRecomendation
} from '../types'

export const reservationOnrequestGetList = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/crm/backoffice/customer/list', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {}),
      ...(params.reservationDate ? { reservationDate: params.reservationDate } : {}),
      ...(params.brandId ? { brandId: params.brandId } : {}),
      ...(params.outletId ? { outletId: params.outletId } : {})
    }
  })
}

export const reservationOnrequestGetListSync = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/crm/backoffice/reservation/sync', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {}),
      ...(params.reservationDate ? { reservationDate: params.reservationDate } : {}),
      ...(params.brandId ? { brandId: params.brandId } : {}),
      ...(params.outletId ? { outletId: params.outletId } : {})
    }
  })
}

export const reservationOnrequestGetListWaitlist = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/crm/backoffice/reservation/waitlist', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {}),
      ...(params.reservationDate ? { reservationDate: params.reservationDate } : {}),
      ...(params.brandId ? { brandId: params.brandId } : {}),
      ...(params.outletId ? { outletId: params.outletId } : {})
    }
  })
}

export const reservationOnrequestGetListFinish = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/crm/backoffice/reservation/finish', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {}),
      ...(params.reservationDate ? { reservationDate: params.reservationDate } : {}),
      ...(params.brandId ? { brandId: params.brandId } : {}),
      ...(params.outletId ? { outletId: params.outletId } : {})
    }
  })
}

export const reservationOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const reservationOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const reservationOnRequestRecomendation = async (params: IPropsRecomendation) => {
  return await utils.HttpClient.get(
    `/api/v1/crm/backoffice/customer/recommendation/${params.reservationId}/${params.customerId}`
  )
}

export const reservationOnRequestDetailCustomer = async (params: IPropsDetail) => {
  return await utils.HttpClient.get(`/api/v1/crm/backoffice/customer/detail/${params.customerId}`)
}

export const reservationOnRequestListMessage = async (params: IPropsRecomendation) => {
  return await utils.HttpClient.get(`/api/v1/crm/backoffice/message/${params.reservationId}/${params.customerId}`)
}

export const reservationOnRequestSendMessage = async (params: IPropsMessage) => {
  return await utils.HttpClient.get(
    `/api/v1/crm/backoffice/message/${params.reservationId}/${params.customerId}/${params.messageType}`
  )
}

export const reservationOnRequestDetailReservation = async (params: IPropsDetailReservation) => {
  return await utils.HttpClient.get(`/api/v1/crm/backoffice/reservation/detail/${params.reservationId}`)
}

export const reservationOnrequestGetListTransaction = async (params: IPropsList, id: string) => {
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

export const reservationOnrequestDetailBrandGroup = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/user/${id}`)
}

export const reservationOnrequestEsb = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/crm/backoffice/reservation/esb', params)
}

export const reservationOnRequestTableAvailable = async (
  outletCode: string,
  reserVationTime: string,
  reservationDate: string
) => {
  return await utils.HttpClient.get(
    `/api/v1/crm/backoffice/reservation/esb/table-available?outletCode=${outletCode}&reserVationTime=${reserVationTime}&reservationDate=${reservationDate}`
  )
}

export const reservationOnRequestTimeAvailable = async (outletCode: string, reservationDate: string) => {
  return await utils.HttpClient.get(
    `/api/v1/crm/backoffice/reservation/esb/time-available?outletCode=${outletCode}&reservationDate=${reservationDate}`
  )
}

export const reservationOnRequestVisitPurpose = async (outletCode: string) => {
  return await utils.HttpClient.get(`/api/v1/crm/backoffice/reservation/esb/visit-purpose?outletCode=${outletCode}`)
}
