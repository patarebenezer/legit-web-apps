/* Third Party Imports */
import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

/* Type Imports */
import {
  IPropsListTransferOut,
  IParamsSavePackaing,
  IParamsReturnProduct,
  IParamsPickup,
  IPropsShipTransferOut,
  IPropsGetListRecommendedProduct
} from 'src/types'

export const transferOutOnrequestGetList = async (params: IPropsListTransferOut) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-out', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.destinationMasterWarehouseName
        ? { destinationMasterWarehouseName: params.destinationMasterWarehouseName }
        : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferOutCode ? { transferOutCode: params.transferOutCode } : {}),
      ...(params.notes ? { notes: params.notes } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const transferOutOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-out/detail/${id}`)
}

export const getProductList = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-out/product-list/${id}`)
}

export const getProductListOutlet = async (transferRequestId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/product-list-outlet/${transferRequestId}`
  )
}

export const getProductListOutletRecommendation = async (params: IPropsGetListRecommendedProduct) => {
  const { transferRequestId, masterProductId, sites } = params

  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/product-list-recommendation/${transferRequestId}/${masterProductId}`,
    {
      params: {
        ...(sites ? { sites } : {})
      }
    }
  )
}

export const getPrintDeliveryOrder = async (deliveryOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/generate-qr/delivery-order/${deliveryOrderId}`
  )
}

export const getPrintKoli = async (transferOutId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/generate-qr/koli/${transferOutId}`
  )
}

export const getReasonList = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-module/code/TRANSFER_OUT/reasons')
}

export const savePackagingResult = async (params: IParamsSavePackaing, transferRequestId: string) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/save-packaging-result/${transferRequestId}`,
    params
  )
}

export const returnProduct = async (params: IParamsReturnProduct) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/transfer-out/return-picklist-product',
    params
  )
}

export const postPickUpOutlet = async (transferOutId: string, params: IParamsPickup) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/pick-up/${transferOutId}`,
    params
  )
}

export const transferOutOnrequestShip = async (params: IPropsShipTransferOut) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/ship/${params.id}`,
    undefined,
    {
      params: {
        ...(params.sites ? { sites: params.sites } : {})
      }
    }
  )
}

export const getCheckPicklistActive = async (transferOutId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/check-picklist/${transferOutId}`
  )
}

export const getAddMoreRecommendation = async (transferRequestId: string, productId: number) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-out/add-more-product-list-recommendation/${transferRequestId}/${productId}`
  )
}
