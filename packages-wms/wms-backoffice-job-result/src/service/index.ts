import * as utils from '@backoffice/utils'
import { IPropsAddJobResult, IPropsListJobResult, IPropRegisterProductInvent } from '../types'

export const jobResultOnRequestGetList = async (params: IPropsListJobResult) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/job-result', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.expectedQty ? { expectedQty: params.expectedQty } : {}),
      ...(params.resultQty ? { resultQty: params.resultQty } : {}),
      ...(params.finishDate ? { finishDate: params.finishDate } : {}),
      ...(params.isPickList ? { isPickList: params.isPickList } : {}),
      ...(params.jobOrderCode ? { jobOrderCode: params.jobOrderCode } : {}),
      ...(params.jobOrderDate ? { jobOrderDate: params.jobOrderDate } : {}),
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const jobResultOnRequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/job-result/${id}`)
}

export const jobResultOnRequestAdd = async (params: IPropsAddJobResult) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/job-result', params)
}

export const registerProductInventory = async (params: IPropRegisterProductInvent) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/job-result/register-production-product',
    params
  )
}

export const jobResultOnRequestPrint = async (id: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/job-result/get-data-print-job-result/${id}`
  )
}

export const jobResultOnRequestScanJobOrderId = async (jobOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/job-scaling/get-job-scaling-id/${jobOrderId}`
  )
}
