import * as utils from '@backoffice/utils'
import type { IPropsQueryParamsSalesOrderReturn, IPropsDropdownSearch, IParamsSubmit } from 'src/types'
import dayjs from 'dayjs'

export const getListDataTable = async (params: IPropsQueryParamsSalesOrderReturn) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sales-order-return', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.shippingTrackingNumber ? { shippingTrackingNumber: params.shippingTrackingNumber } : {}),
      ...(params.customerCode ? { customerCode: params.customerCode } : {}),
      ...(params.customerName ? { customerName: params.customerName } : {}),
      ...(params.purchaseOrderNumber ? { purchaseOrderNumber: params.purchaseOrderNumber } : {}),
      ...(params.salesOrderNumber ? { salesOrderNumber: params.salesOrderNumber } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const postSubmitSalesReturn = async (params: IParamsSubmit) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/sales-order-return', params)
}

export const getListReason = async () => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/master-module/code/SALES_ORDER_RETURN/reasons'
  )
}

export const getDetailSalesReturn = async (salesOrderOutId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-return/detail/${salesOrderOutId}`
  )
}

export const getDataPrintSales = async (salesOrderReturnInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-return/print/${salesOrderReturnInventoryId}`
  )
}

export const getDetailProductSalesReturn = async (salesOrderOutId: string, salesOrderOutInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-return/detail/${salesOrderOutId}/${salesOrderOutInventoryId}`
  )
}

export const getDropdownSalesOut = async (params: IPropsDropdownSearch) => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/sales-order-out/find-by-sales-order-number',
    {
      params: {
        ...(params.search ? { search: params.search } : {}),
        ...(params.sites ? { sites: params.sites } : {})
      }
    }
  )
}

export const getPresignImage = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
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
