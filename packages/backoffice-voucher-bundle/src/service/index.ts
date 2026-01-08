import * as utils from '@backoffice/utils'
import { IPropsListVoucherBundle, IPropsVoucherBundle } from '../types'

export const voucherBundleListOnrequestGetList = async (params: IPropsListVoucherBundle) => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/bundle', {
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

export const voucherBundleOnRequestAdd = async (params: IPropsVoucherBundle) => {
  return await utils.HttpClient.post('/api/v1/backoffice/voucher/bundle', params)
}

export const voucherBundleOnRequestUpdate = async (params: IPropsVoucherBundle, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/voucher/bundle/${id}`, params)
}

export const voucherBundleOnRequestDetail = async (params: { voucherId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/voucher/bundle/${params.voucherId}`)
}

export const voucherBundleOnRequestBundlingList = async (params: { bundleId: string | null }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/voucher/bundle/bundling`, {
    params: {
      ...(params?.bundleId ? { bundleId: params?.bundleId } : {})
    }
  })
}

export const voucherBundleOnrequestVoucherCode = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/bundle/bundling/dropdown')
}

export const voucherBundleExport = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/loyalty/export/voucherBundle', { params, responseType: 'blob' })
}
