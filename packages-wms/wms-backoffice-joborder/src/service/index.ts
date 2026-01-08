import * as utils from '@backoffice/utils'
import type {
  IPropsListJobOrder,
  IPropsAddJobOrder,
  IPropsListRecipe,
  IPropsAddJobPickList,
  TApiAddJobOrderResponse
} from 'src/types'

export const jobOrderOnRequestGetList = async (params: IPropsListJobOrder) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/job-order', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.expectedQty ? { expectedQty: params.expectedQty } : {}),
      ...(params.finishDate ? { finishDate: params.finishDate } : {}),
      ...(params.jobOrderCode ? { jobOrderCode: params.jobOrderCode } : {}),
      ...(params.jobOrderDate ? { jobOrderDate: params.jobOrderDate } : {}),
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.status !== 'IN_PROGRESS' ? { status: params.status } : {}),
      ...(params.status === 'IN_PROGRESS' ? { isPickList: true } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const jobOrderOnRequestAdd = async (params: IPropsAddJobOrder) => {
  return await utils.HttpClient.post<TApiAddJobOrderResponse>(
    '/api/supply-chain/v1/backoffice/inventory/job-order',
    params
  )
}

export const jobOrderOnRequestAddAsDraft = async (params: IPropsAddJobOrder) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/job-order/draft', params)
}

export const jobOrderOnRequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/job-order/${id}`)
}

export const jobOrderOnRequestGetListRecipe = async (params: IPropsListRecipe) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/recipe/get-by-params`, {
    params: {
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sites ? { sites: params.sites } : {})
    }
  })
}

export const jobOrderOnRequestGetRecipeDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/recipe/get-product/${id}`)
}

export const jobOrderOnRequestGetRecipeData = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/recipe/${id}`)
}

export const jobOrderOnRequestAddJobPickList = async (params: IPropsAddJobPickList) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/job-pick-list`, params)
}

export const jobOrderOnRequestPrint = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/job-order/print-job-order/${id}`, {
    params: {
      linkJobOrder: `${process.env.NEXT_PUBLIC_BASE_URL}/wms/job-order/detail/${id}`
    }
  })
}

export const deleteDraft = async (id: string) => {
  return await utils.HttpClient.delete(`/api/supply-chain/v1/backoffice/inventory/job-order/${id}`)
}
