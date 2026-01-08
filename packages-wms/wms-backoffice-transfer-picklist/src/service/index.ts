import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

import type {
  IPropsListTransferPicklist,
  IPropsAutorize,
  ITypeEndPickList,
  IParamsPickup,
  IPropsWithdraw,
  TParamsGetProductByBasketCode
} from 'src/types'

export const transferPicklistOnrequestGetList = async (params: IPropsListTransferPicklist) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-pick-list', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.destinationMasterWarehouseName
        ? { destinationMasterWarehouseName: params.destinationMasterWarehouseName }
        : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.notes ? { notes: params.notes } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const transferPicklistOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/detail/${id}`)
}

export const productList = async (transferRequestId: string, picklistId: string | null) => {
  if (picklistId) {
    return await utils.HttpClient.get(
      `/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/product-list/${transferRequestId}`,
      {
        params: {
          ...(picklistId ? { picklistId } : {})
        }
      }
    )
  }
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/product-list/${transferRequestId}`
  )
}

export const withdrawOnUpdate = async (params: IPropsWithdraw, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/transfer-request/withdraw/${id}`, params)
}

export const pickUpProduct = async (params: IParamsPickup, transferPickListId: string) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/pick-up/${transferPickListId}`,
    params
  )
}

export const authorizeTransferReq = async (params: IPropsAutorize) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-request/authorize/${params.transferRequestId}`
  )
}

export const startTransferPicklist = async (params: IPropsAutorize) => {
  const { transferRequestId } = params
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/start/${transferRequestId}`
  )
}

export const endTransferPicklist = async (params: ITypeEndPickList) => {
  const { transferPicklistId, transferRequestId } = params
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/end/${transferRequestId}/${transferPicklistId}`
  )
}

export const closeTransferPicklist = async (params: IPropsAutorize) => {
  const { transferRequestId } = params
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-request/close/${transferRequestId}`
  )
}

export const searchOrQrcodeProduct = async (params: TParamsGetProductByBasketCode) => {
  const { basketCode, warehouseId } = params

  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/product-inventory/get-inventory-warehouse/${basketCode}/${warehouseId}`
  )
}

export const getProductGuidance = async (productId: number) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/product-inventory/guidance/${productId}/MAIN`
  )
}

export const getRecommendationSpecificLocation = async (transferPickListId: string, productInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-pick-list/recommendation-specific-inventory/${transferPickListId}/${productInventoryId}`
  )
}
