import * as utils from '@backoffice/utils'
import { IPropsImportFileInject, IPropsList, IPropsManualInject, IPropsPOSVoucher } from '../types'

export const posVoucherOnRequestListTable = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/pos/voucher', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const posVoucherOnrequestGetDropdownContent = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/external/outlet')
}

export const posVoucherOnRequestAdd = async (params: IPropsPOSVoucher) => {
  return await utils.HttpClient.post('/api/v1/backoffice/pos/voucher', params)
}

export const posVoucherOnRequestDetail = async (params: { id: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/pos/voucher/${params.id}`)
}

export const posVoucherOnRequestGetOutletHasUsed = async (params: { eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/pos/voucher/outlet/used`, { params })
}

export const posVoucherOnrequestUpdate = async (params: IPropsPOSVoucher, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/pos/voucher/${id}`, params)
}

export const posVoucherOnRequestListHistory = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/pos/voucher/history/${id}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const posVoucherOnrequestExportListHistory = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/pos/voucher/history/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const posVoucherOnrequestExportVoucherCode = async (id: string | undefined, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/pos/voucher/code/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const posVoucherOnRequestEventList = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/token/dropdown/event?status=ACTIVE')
}

export const posVoucherOnRequestListInjectVoucher = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/posVoucher/claim/list', {
    params: {
      posVoucherId: id,
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const posVoucherOnRequestImportInjectVoucher = async (params: IPropsImportFileInject) => {
  return await utils.HttpClient.post('/api/v1/backoffice/posVoucher/claim/upload', params)
}

export const documentUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/imports', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const customerListOnrequestGetList = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const posVoucherManualInject = async (params: IPropsManualInject) => {
  return await utils.HttpClient.post('/api/v1/backoffice/posVoucher/claim', params)
}
