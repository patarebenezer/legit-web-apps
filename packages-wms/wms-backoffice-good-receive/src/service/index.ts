import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'
import type {
  IPropsAddGoodsReceive,
  IPropsEditQtyReceivedGoodsReceive,
  IPropsGetDetailGoodsReceive,
  IPropsListGoodReceive,
  IPropsReturnGoodsReceive
} from 'src/types'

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
      ...(params.status ? { status: params.status } : {})
    }
  })
}

export const goodsReceiveOnRequestGetListReason = async () => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/master-module/code/GOODS_RECEIVE/reasons'
  )
}

export const goodsReceiveOnRequestGetDetail = async (props: IPropsGetDetailGoodsReceive) => {
  const { purchaseOrderId, masterProductId } = props

  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/detail/${purchaseOrderId}`,
    {
      params: {
        ...(masterProductId ? { masterProductId } : {})
      }
    }
  )
}

export const goodsReceiveOnRequestGetSubmittedFormDetail = async (gRPOProductId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/gr-po-product/${gRPOProductId}`
  )
}

export const goodsReceiveOnRequestAdd = async (params: IPropsAddGoodsReceive) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request', params)
}

export const goodsReceiveOnRequestEditQuantityReceived = async (
  gRPOProductId: string,
  params: IPropsEditQtyReceivedGoodsReceive
) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/editQty/${gRPOProductId}`,
    params
  )
}

export const goodsReceiveOnRequestReturn = async (params: IPropsReturnGoodsReceive) => {
  return await utils.HttpClient.put('/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request', params)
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

export const getGoodReceiveSlip = async (purchaseOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/goods-receive-purchase-request/print-gr-slip/${purchaseOrderId}`
  )
}
