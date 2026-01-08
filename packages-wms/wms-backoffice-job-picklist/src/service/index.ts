import * as utils from '@backoffice/utils'
import {
  IPropsGetDetailJobPickList,
  IPropsPickProductJobPickList,
  IPropsStartOrEndJobPickList,
  TParamsGetProductByBasketCode
} from 'src/types'

export const jobPickListOnRequestGetActiveJobPickList = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/job-pick-list/get-job-pick-list-active')
}

export const jobPickListOnRequestGetDetail = async (params: IPropsGetDetailJobPickList) => {
  const { jobPickListId, jobPickListUserId, jobOrderIds } = params

  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/job-pick-list/${jobPickListId}`, {
    params: { jOReferences: JSON.stringify(jobOrderIds), jobPickListUserId }
  })
}

export const jobPickListOnRequestStartOrEnd = async (id: string, params: IPropsStartOrEndJobPickList) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/job-pick-list/job-pick-list-user/${id}`,
    undefined,
    {
      params: {
        status: params.status,
        jOReferences: JSON.stringify(params.jOReferences)
      }
    }
  )
}

export const jobPickListOnRequestClose = async (id: string) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/job-pick-list/close-job-pick-list/${id}`
  )
}

export const jobPickListOnRequestGetInventory = async (params: TParamsGetProductByBasketCode) => {
  const { basketCode, masterWarehouseId } = params

  return await utils.HttpClient.get(
    `api/supply-chain/v1/backoffice/inventory/product-inventory/get-inventory-warehouse/${basketCode}`,
    {
      params: {
        ...(masterWarehouseId ? { masterWarehouseId } : {})
      }
    }
  )
}

export const jobPickListOnRequestProductPickUp = async (params: IPropsPickProductJobPickList) => {
  return await utils.HttpClient.post(
    `api/supply-chain/v1/backoffice/inventory/job-pick-list/pick-product-inventory`,
    params
  )
}
