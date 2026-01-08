import * as utils from '@backoffice/utils'
import { IPropsListTransferInvestigate, IPropsParamUpdate } from 'src/types'

export const getListTable = async (params: IPropsListTransferInvestigate) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-investigate', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.deliveryDate ? { deliveryDate: params.deliveryDate } : {}),
      ...(params.destination ? { destination: params.destination } : {}),
      ...(params.transferInvestigateCode ? { transferInvestigateCode: params.transferInvestigateCode } : {}),
      ...(params.origin ? { origin: params.origin } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.remarks ? { remarks: params.remarks } : {}),
      ...(params.transferOutCode ? { transferOutCode: params.transferOutCode } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getDetail = async (transferInvestigateId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-investigate/${transferInvestigateId}`
  )
}

export const getDetailView = async (transferInvestigateId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-investigate/${transferInvestigateId}/view`
  )
}

export const putUpdate = async (transferInvestigateId: string, params: IPropsParamUpdate) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-investigate/${transferInvestigateId}`,
    params
  )
}

export const getReasonList = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-module/code/TV/reasons')
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/wms', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}
