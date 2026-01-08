import * as utils from '@backoffice/utils'
import {
  IPropsListToken,
  IPropsToken,
  IPropsExportFile,
  IPropsTopUp,
  IPropsRefundSubmit,
  IPropsPresale,
  IPropsInputWinner,
  IPropsList,
  IPropsImportFileInject
} from '../types'

export const presaleOnRequestDeleteData = async (params: { tokenId: string | undefined }) => {
  return await utils.HttpClient.delete(`/api/v1/presaleprogram/backoffice/${params.tokenId}`)
}

export const presaleOnrequestGetList = async (tokenId: string, eventId: string, params: IPropsListToken) => {
  return await utils.HttpClient.get(`/api/v1/presaleprogram/backoffice/${eventId}/${tokenId}`, { params })
}

export const presaleOnrequestGetHistory = async (presaleProgramId: string, params: IPropsListToken) => {
  return await utils.HttpClient.get(`/api/v1/presaleprogram/backoffice/${presaleProgramId}/history`, { params })
}

export const presaleOnrequestGetVoucherHistory = async (params: IPropsListToken) => {
  return await utils.HttpClient.get('/api/v1/backoffice/posVoucher/historyPresale', { params })
}

export const tokenOnrequestGetList = async (params: IPropsListToken) => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/token', { params })
}

export const tokenOnrequestGetListHistory = async (id: string, params: IPropsListToken) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/topUp/history/${id}`, { params })
}

export const tokenOnrequestExportList = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/export/token`, {
    params,
    responseType: 'blob'
  })
}

export const tokenOnrequestExportListHistory = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/export/token/topUp/history/${id}`, {
    params,
    responseType: 'blob'
  })
}

export const tokenOnrequestExportListHistoryPresale = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/export/presaleProgram/${id}/history`, {
    params,
    responseType: 'blob'
  })
}

export const tokenOnrequestExportListHistoryPresaleVoucher = async (id: string, params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/presaleProgram/${id}/history`, {
    params,
    responseType: 'blob'
  })
}

export const tokenOnRequestEventList = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/event/dropdown')
}

export const tokenOnRequestAddPresale = async (params: IPropsPresale) => {
  return await utils.HttpClient.post('/api/v1/presaleprogram/backoffice', params)
}

export const tokenOnRequestAddToken = async (params: IPropsToken) => {
  return await utils.HttpClient.post('/api/v1/event/backoffice/token', params)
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

export const tokenOnRequestDetailData = async (params: { tokenId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/${params.tokenId}`)
}

export const presaleOnRequestDetailData = async (params: { tokenId: string }) => {
  return await utils.HttpClient.get(`/api/v1/presaleprogram/backoffice/${params.tokenId}`)
}

export const presaleOnRequestDuplicateData = async (params: { id: string }) => {
  return await utils.HttpClient.post(`/api/v1/presaleprogram/backoffice/copy`, params)
}

export const presaleOnRequestEditData = async (id: string, params: IPropsPresale) => {
  return await utils.HttpClient.put(`/api/v1/presaleprogram/backoffice/${id}`, params)
}

export const tokenOnRequestEditToken = async (id: string, params: IPropsToken) => {
  return await utils.HttpClient.put(`/api/v1/event/backoffice/token/${id}`, params)
}

export const tokenOnRequestDeleteData = async (params: { tokenId: string | undefined }) => {
  return await utils.HttpClient.delete(`/api/v1/event/backoffice/token/${params.tokenId}`)
}

export const tokenOnRequestFindCustomer = async (params: { value: string }) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user/event/topUp', {
    params: {
      ...(params.value ? { value: params.value } : {})
    }
  })
}

export const tokenOnrequestFindTokenBalance = async (params: { userId: string; eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/user/balance/${params.userId}`, {
    params: {
      eventId: params.eventId
    }
  })
}

export const tokenOnRequestTopUp = async (params: IPropsTopUp) => {
  return await utils.HttpClient.post('/api/v1/event/backoffice/token/topUp', params)
}

export const tokenOnRefundCheck = async (params: { qrString: string }) => {
  return await utils.HttpClient.post('/api/v1/event/backoffice/token/check/refund', params)
}

export const tokenOnRefund = async (params: IPropsRefundSubmit) => {
  return await utils.HttpClient.post('/api/v1/event/backoffice/token/refund', params)
}

export const refundOnrequestListReportTable = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/${id}`)
}

export const presaleOnrequestFindPresaleReward = async (params: { userId: string; eventId: string }) => {
  return await utils.HttpClient.get(`/api/v1/event/backoffice/token/user/balance/${params.userId}`, {
    params: {
      eventId: params.eventId
    }
  })
}

export const presaleOnrequestFindPresaleVoucher = async (eventId: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/pos/voucher?isPresaleReward=true&eventId=${eventId}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const tokenOnRequestListInputWinner = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/presaleprogram/backoffice/winner/${id}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const tokenORequestImportInputWinner = async (params: IPropsImportFileInject) => {
  return await utils.HttpClient.post('/api/v1/backoffice/event/import/presaleprogram/winner', params)
}

export const customerCouponListOnrequestGetList = async (id: string, params: IPropsList) => {
  return await utils.HttpClient.get(`/api/v1/presaleprogram/backoffice/${id}/history`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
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

export const tokenInputWinner = async (id: string, params: IPropsInputWinner[]) => {
  return await utils.HttpClient.post(`/api/v1/presaleprogram/backoffice/winner/${id}`, params)
}

export const winnerOnRequestDeleteData = async (params: { winnerId: string | undefined }) => {
  return await utils.HttpClient.delete(`/api/v1/presaleprogram/backoffice/winner/${params?.winnerId}`)
}
