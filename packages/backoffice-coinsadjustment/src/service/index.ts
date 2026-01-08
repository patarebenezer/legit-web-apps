import * as utils from '@backoffice/utils'
import { IPropsListCoinsAdjustment, IPropsListCustomerList, IPropsCoinsAdjustment } from '../types'

export const coinsAdjustmentListOnrequestGetList = async (params: IPropsListCoinsAdjustment) => {
  return await utils.HttpClient.get('/api/v1/backoffice/coin/adjustment', {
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

export const coinsAdjustmentOnRequestAdd = async (params: IPropsCoinsAdjustment) => {
  return await utils.HttpClient.post('/api/v1/backoffice/coin/adjustment', params)
}

export const coinsAdjustmentOnRequestUpdate = async (params: IPropsCoinsAdjustment, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/coin/adjustment/${id}`, params)
}

export const coinsAdjustmentOnRequestDetail = async (params: { coinId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/coin/adjustment/${params.coinId}`)
}

export const coinsAdjustmentOnRequestListProgram = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/coin/notDraft')
}

export const customerListOnrequestGetList = async (params: IPropsListCustomerList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/membership/memberCode', {
    params: {
      ...(params.value ? { value: params.value } : {})
    }
  })
}

export const coinsAdjustmentListExport = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/loyalty/export/coin/adjustment', {
    params,
    responseType: 'blob'
  })
}
