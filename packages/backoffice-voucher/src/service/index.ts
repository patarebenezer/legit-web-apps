import * as utils from '@backoffice/utils'
import {
  IPropsListVoucher,
  // IPropsGetListCategory,
  IPropsGetListBrand,
  IPropsGetListProduct,
  IPropsVoucher,
  IPropsDetailVoucher
} from '../types'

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

export const getListCategoryGeneral = async (payload: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/categoryGeneralByCategoryGroups', payload)
}

export const voucherOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const coinsOnRequestListCustomer = async (params: IPropsGetListProduct) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProduct', params)
}

export const voucherOnrequestAdd = async (params: IPropsVoucher) => {
  return await utils.HttpClient.post('/api/v1/backoffice/voucher', params)
}

export const voucherOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const voucherOnrequestListCategoryOutlet = async (params: any) => {
  return await utils.HttpClient.post(
    '/api/v1/core/backoffice/menuCategoryOutlet/inquireListCategoryOutletByOutletId',
    params
  )
}

export const voucherOnRequestListProduct = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProductByCategoryOutletIds', params)
}

export const voucherOnRequestDetailProgram = async (params: IPropsDetailVoucher) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/voucher/${params.voucherID}`)
}

export const voucherOnrequestUpdate = async (params: IPropsVoucher, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/voucher/${id}`, params)
}

export const voucherOnRequestListHistory = async (id: string, params: IPropsListVoucher) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/voucher/history/${id}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const voucherOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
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

export const voucherOnrequestListTier = async (params: IPropsListVoucher) => {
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

export const getListCategoryGroup = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/groupCategory')
}

export const voucherOnrequestExportListVoucher = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/loyalty/export/voucher', { params, responseType: 'blob' })
}

export const voucherOnrequestExportListHistory = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/voucher/history/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const voucherOnrequestExportVoucherCode = async (id: string | undefined, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/eVoucher/code/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const voucherOnrequestListContentNotification = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/notification/dropdown/autoPushNotification')
}

export const voucherOnrequestExportReportNotification = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/voucher/notification/${id}`, {
    params,
    responseType: 'blob'
  })
}
