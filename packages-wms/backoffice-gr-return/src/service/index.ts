import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'
import type {
  IPropsListGoodReceive,
  IPropsDropdownPoNumber,
  IParamsSubmitProcess,
  IParamsSubmitReturnCategory,
  IPropsGetDropdownGrNumber,
  TParamsExpDateProduct
} from 'src/types'

export const goodsReceiveOnRequestGetList = async (params: IPropsListGoodReceive) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return', {
    params: {
      limit: params.limit,
      orderBy: params.orderBy,
      pageIndex: params.pageIndex,
      sortBy: params.sortBy,
      ...(params.purchaseOrderCode ? { purchaseOrderCode: params.purchaseOrderCode } : {}),
      ...(params.goodsReceiveCode ? { goodsReceiveCode: params.goodsReceiveCode } : {}),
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

export const getDropdownPoNumber = async (params: IPropsDropdownPoNumber) => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/purchase-order-number',
    {
      params: {
        ...(params.purchaseOrderNumber ? { purchaseOrderNumber: params.purchaseOrderNumber } : {}),
        ...(params.sites ? { sites: params.sites } : {})
      }
    }
  )
}

export const getDropdownGrNumber = async (params: IPropsGetDropdownGrNumber) => {
  const { purchaseOrderId, sites } = params
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/goods-receive/${purchaseOrderId}`,
    {
      params: {
        ...(sites ? { sites } : {})
      }
    }
  )
}

export const getProductlist = async (goodsReceiveId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/product-list/${goodsReceiveId}`
  )
}

export const postProcess = async (params: IParamsSubmitProcess) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/process',
    params
  )
}

export const postSubmitReturnCategory = async (params: IParamsSubmitReturnCategory) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/submit',
    params
  )
}

export const getListReason = async () => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/master-module/code/GOODS_RECEIVE_RETURN/reasons'
  )
}

export const getDetailProduct = async (goodsReceivePurchaseOrderProductId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/product-return/${goodsReceivePurchaseOrderProductId}`
  )
}

export const getGoodReceiveSlip = async (goodsReceivePurchaseOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/print-gr-slip/${goodsReceivePurchaseOrderId}`
  )
}

export const getDetailInformation = async (gRPOReturnId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/detail/${gRPOReturnId}`
  )
}

export const getExpDateProduct = async (props: TParamsExpDateProduct) => {
  const { goodsReceivePurchaseOrderId, purchaseOrderProductId, bucketCode } = props
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-order-return/expired_date/${goodsReceivePurchaseOrderId}/${purchaseOrderProductId}`,
    {
      params: {
        ...(bucketCode ? { bucketCode: bucketCode } : {})
      }
    }
  )
}
