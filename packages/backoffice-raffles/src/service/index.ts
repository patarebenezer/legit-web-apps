import * as utils from '@backoffice/utils'
import { IPropsList, IPropsGetListBrand, IPropsGift, IPropsDorprize, IPropsDetailGift } from '../types'

export const rafflesOnRequestListTable = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/doorprize', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const rafflesOnRequestCustomerListTable = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/doorprize/${id}/member`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const rafflesOnRequestWinnerListTable = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/doorprize/${id}/winner`, {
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

export const rafflesOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const rafflesOnRequestAdd = async (params: IPropsDorprize) => {
  return await utils.HttpClient.post('/api/v1/backoffice/doorprize', params)
}

export const rafflesOnRequestDetail = async (params: { rafflesId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/doorprize/${params.rafflesId}`)
}

export const rafflesOnRequestUpdate = async (params: IPropsDorprize, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/doorprize/${id}`, params)
}

export const rafflesOnRequestAddGift = async (params: IPropsGift) => {
  return await utils.HttpClient.post('/api/v1/backoffice/doorprize/gift', params)
}

export const rafflesOnRequestDetailGift = async (params: { rafflesId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/doorprize/gift/${params.rafflesId}`)
}

export const rafflesOnRequestDeleteGift = async (params: IPropsDetailGift) => {
  return await utils.HttpClient.delete(`/api/v1/backoffice/doorprize/gift/${params.giftId}`)
}

export const rafflesOnRequestUpdateGift = async (params: IPropsGift, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/doorprize/gift/${id}`, params)
}
