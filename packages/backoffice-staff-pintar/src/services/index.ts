import * as utils from '@backoffice/utils'
import {
  CreateCampaignParams,
  DuplicateCampaignParams,
  GetListBrandByCampaignParams,
  GetListBrandParams,
  GetListCampaignParams,
  GetListOutletByCampaignParams,
  GetListOutletParams,
  IPropsListMisson,
  IPropsListVoucher,
  UpdateCampaignParams
} from 'src/types'

export const getListBrand = async (params: GetListBrandParams) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const getListOutletbyBrandId = async (params: GetListOutletParams) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const createCampaign = async (params: CreateCampaignParams) => {
  return await utils.HttpClient.post(`/api/outlet/v1/outlet-campaign/campaign/backoffice`, params)
}

export const getListCampaign = async (params: GetListCampaignParams) => {
  return await utils.HttpClient.post('/api/outlet/v1/outlet-campaign/campaign/backoffice/inquireListCampaign', params)
}

export const getListBrandByCampaignId = async (params: GetListBrandByCampaignParams) => {
  return await utils.HttpClient.post(
    '/api/outlet/v1/outlet-campaign/campaign/backoffice/listCampaignBrandByCampaignId',
    params
  )
}

export const getListOutletByCampaignId = async (params: GetListOutletByCampaignParams) => {
  return await utils.HttpClient.post(
    '/api/outlet/v1/outlet-campaign/campaign/backoffice/listCampaignOutletByCampaignId',
    params
  )
}

export const duplicateCampaign = async (params: DuplicateCampaignParams) => {
  return await utils.HttpClient.post('/api/outlet/v1/outlet-campaign/campaign/backoffice/duplicate', params)
}

export const downloadSummary = async () => {
  return await utils.HttpClient.post(
    '/api/outlet/v1/outlet-campaign/campaign/backoffice/exportAttendanceSummary',
    {},
    { responseType: 'blob' }
  )
}

export const downloadDetail = async () => {
  return await utils.HttpClient.post(
    '/api/outlet/v1/outlet-campaign/campaign/backoffice/exportAttendanceDetail',
    {},
    { responseType: 'blob' }
  )
}

export const getDetailCampaign = async (params: string) => {
  return await utils.HttpClient.get(`/api/outlet/v1/outlet-campaign/campaign/backoffice/show/${params}`)
}

export const updateCampaign = async (params: UpdateCampaignParams) => {
  return await utils.HttpClient.post(`/api/outlet/v1/outlet-campaign/campaign/backoffice/update`, params)
}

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

export const voucherListOnrequestGetList = async (params: IPropsListVoucher) => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const uploadDocTask = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/imports', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.error('error>imageUploader', error)
  }
}

export const uploadFileCampaign = async (params: any) => {
  try {
    let data = new FormData()
    data.append('idUrl', params.idUrl)
    return await utils.HttpClient.post('/api/outlet/v1/outlet-campaign/backoffice/import/campaign', data, {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('error>imageUploader', error)
  }
}
