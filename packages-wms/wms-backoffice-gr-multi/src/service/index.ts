import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

import type { IPropsListGoodReceive, IParamsSubmitTemp, IParamsSubmitGr } from 'src/types'

export const goodsReceiveOnRequestGetList = async (params: IPropsListGoodReceive) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request', {
    params: {
      limit: params.limit,
      orderBy: params.orderBy,
      pageIndex: params.pageIndex,
      sortBy: params.sortBy,
      ...(params.purchaseOrderCode ? { purchaseOrderCode: params.purchaseOrderCode } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.supplierName ? { supplierName: params.supplierName } : {}),
      ...(params.notes ? { notes: params.notes } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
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

export const goodsReceiveOnRequestGetImageUrl = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
}

export const getDetailInformation = async (purchaseOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/detail-v2/${purchaseOrderId}`
  )
}

export const getDetailProductList = async (purchaseOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/product-list-v2/${purchaseOrderId}`
  )
}

export const getSubmittedData = async (purchaseOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/goods-receive/${purchaseOrderId}`
  )
}

export const postSubmitTemp = async (params: IParamsSubmitTemp) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/save-temp',
    params
  )
}

export const postSubmitGr = async (params: IParamsSubmitGr) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/submit',
    params
  )
}

export const getGoodReceiveSlip = async (goodsReceivePurchaseOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/print-gr-slip/${goodsReceivePurchaseOrderId}`
  )
}

export const getTransferUom = async (purchaseOrderProductId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/transfer-uom/${purchaseOrderProductId}`
  )
}

export const getPrintKoli = async (goodsReceivePurchaseOrderProductId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/generate-qr-bucket/${goodsReceivePurchaseOrderProductId}`
  )
}
