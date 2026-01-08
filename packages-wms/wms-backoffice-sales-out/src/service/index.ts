import * as utils from '@backoffice/utils'
import type { IPropsQueryParamsSalesOrderOut, IParamsReturnProduct, IParamsSavePackaing } from 'src/types'
import dayjs from 'dayjs'

export const getListDataTable = async (params: IPropsQueryParamsSalesOrderOut) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sales-order-out', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.salesOrderOutStatus ? { salesOrderOutStatus: params.salesOrderOutStatus } : {}),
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

export const getDetailSalesOut = async (salesOrderOutId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-out/detail/${salesOrderOutId}`
  )
}

export const postReturnProduct = async (params: IParamsReturnProduct) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/sales-order-out/return-product', params)
}

export const postShipped = async (salesOrderOutId: string) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-out/shipped/${salesOrderOutId}`
  )
}

export const getShipped = async (salesOrderOutId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-out/shipped-pop-up/${salesOrderOutId}`
  )
}

export const postSaveTotalPackage = async (salesOrderOutId: string, params: IParamsSavePackaing) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-out/saveTotalPackage/${salesOrderOutId}`,
    params
  )
}

export const getSalesOrderPrint = async (salesOrderOutId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-out/print-sales-order-out/${salesOrderOutId}`,
    {
      params: {
        linkSalesOrderOut: `${process.env.NEXT_PUBLIC_BASE_URL}/en/wms/sales-order-out/detail/${salesOrderOutId}`
      }
    }
  )
}

export const getReasonList = async () => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/master-module/code/SALES_ORDER_OUT/reasons'
  )
}
